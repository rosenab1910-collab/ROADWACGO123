import { useCallback, useEffect, useState } from "react";
import type { Coordinates } from "@/types";

interface GeolocationErrorState {
  code: number;
  message: string;
}

interface GeolocationState {
  coordinates: Coordinates | null;
  address: string | null;
  error: GeolocationErrorState | null;
  isLoading: boolean;
  getCurrentPosition: () => Promise<Coordinates | null>;
  watchPosition: (onChange?: (coordinates: Coordinates) => void) => () => void;
}

const isBrowser = typeof window !== "undefined";

export function useGeolocation(): GeolocationState {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  const [error, setError] = useState<GeolocationErrorState | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const resolveAddress = useCallback(async (coords: Coordinates) => {
    setAddress(`${coords.lat.toFixed(4)}, ${coords.lng.toFixed(4)}`);
  }, []);

  const getCurrentPosition = useCallback(() => {
    return new Promise<Coordinates | null>((resolve) => {
      if (!isBrowser || !navigator.geolocation) {
        setError({ code: 0, message: "Geolocation is not supported in this browser." });
        resolve(null);
        return;
      }

      setIsLoading(true);

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const nextCoordinates = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          setCoordinates(nextCoordinates);
          setError(null);
          await resolveAddress(nextCoordinates);
          setIsLoading(false);
          resolve(nextCoordinates);
        },
        (geolocationError) => {
          const nextError = {
            code: geolocationError.code,
            message: geolocationError.message,
          };

          setError(nextError);
          setIsLoading(false);
          resolve(null);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );
    });
  }, [resolveAddress]);

  const watchPosition = useCallback(
    (onChange?: (coordinates: Coordinates) => void) => {
      if (!isBrowser || !navigator.geolocation) {
        setError({ code: 0, message: "Geolocation is not supported in this browser." });
        return () => undefined;
      }

      const watchId = navigator.geolocation.watchPosition(
        async (position) => {
          const nextCoordinates = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };

          setCoordinates(nextCoordinates);
          setError(null);
          await resolveAddress(nextCoordinates);
          onChange?.(nextCoordinates);
        },
        (geolocationError) => {
          setError({
            code: geolocationError.code,
            message: geolocationError.message,
          });
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    },
    [resolveAddress]
  );

  useEffect(() => {
    void getCurrentPosition();
  }, [getCurrentPosition]);

  return {
    coordinates,
    address,
    error,
    isLoading,
    getCurrentPosition,
    watchPosition,
  };
}
