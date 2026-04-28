import emergencyContacts from "@/data/emergencyContacts.json";
import type { Coordinates, EmergencyService, EmergencyType, Language } from "@/types";

export type EmergencyLocation = Coordinates & {
  address: string;
  accuracy?: number;
  state?: string;
  district?: string;
};

export type NationalNumber = {
  number: string;
  name: string;
  subtext: string;
  icon: string;
  iconBg: string;
  primary: boolean;
};

export const NATIONAL_NUMBERS: NationalNumber[] = [
  { number: "108", name: "Ambulance", subtext: "Free • 24/7 • All India", icon: "🚑", iconBg: "bg-red-500/20", primary: true },
  { number: "100", name: "Police", subtext: "Emergency • 24/7 • All India", icon: "👮", iconBg: "bg-blue-500/20", primary: true },
  { number: "1033", name: "Road Accident", subtext: "NHAI Helpline • Highway Help", icon: "🛣️", iconBg: "bg-amber-500/20", primary: false },
  { number: "112", name: "Emergency", subtext: "Unified Emergency • All India", icon: "🆘", iconBg: "bg-purple-500/20", primary: false },
  { number: "102", name: "Ambulance", subtext: "State Ambulance Service", icon: "🏥", iconBg: "bg-green-500/20", primary: false },
  { number: "1800-180-1520", name: "NHAI Helpline", subtext: "National Highway Authority", icon: "🛤️", iconBg: "bg-cyan-500/20", primary: false },
];

export const EMERGENCY_STORAGE_PREFIX = "roadwatch-emergency:";

export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
) {
  const toRad = (value: number) => (value * Math.PI) / 180;
  const earthRadiusKm = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateEtaMinutes(distanceKm: number) {
  return Math.max(3, Math.round(distanceKm * 4));
}

type RawEmergencyService = {
  id: string;
  name: string;
  type: string;
  distance_km?: number;
  eta_minutes?: number;
  phone: string;
  address: string;
  coordinates: Coordinates;
  is_24_7: boolean;
  is_free: boolean;
  specialization?: string[];
};

function normalizeEmergencyService(service: RawEmergencyService): EmergencyService {
  return {
    ...service,
    type: service.type as EmergencyType,
  };
}

function normalizeEmergencyServices(services: RawEmergencyService[]): EmergencyService[] {
  return services.map(normalizeEmergencyService);
}

export function getEmergencyContactsByState(state?: string): EmergencyService[] {
  if (!state) return [];
  const stateEntry = emergencyContacts.find((entry) => entry.state.toLowerCase() === state.toLowerCase());
  return normalizeEmergencyServices((stateEntry?.services ?? []) as RawEmergencyService[]);
}

export function getCachedEmergencyServices(state?: string): EmergencyService[] {
  if (typeof window === "undefined") {
    return getEmergencyContactsByState(state).map((service) => ({
      ...service,
      distance_km: service.distance_km ?? 0,
    }));
  }

  if (!state) return getEmergencyContactsByState(state);

  const cacheKey = `${EMERGENCY_STORAGE_PREFIX}${state}`;
  const cached = window.localStorage.getItem(cacheKey);
  if (cached) {
    try {
      return normalizeEmergencyServices(JSON.parse(cached) as RawEmergencyService[]);
    } catch {
      // fall back to static data
    }
  }

  const services = getEmergencyContactsByState(state);
  window.localStorage.setItem(cacheKey, JSON.stringify(services));
  return services;
}

export function cacheEmergencyServices(state: string, services: EmergencyService[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(`${EMERGENCY_STORAGE_PREFIX}${state}`, JSON.stringify(services));
}

export function getLocalizedEmergencyText(language: Language, key: "holdForHelp" | "shareLocation") {
  const texts: Record<typeof key, Record<Language, string>> = {
    holdForHelp: {
      en: "Hold the SOS button for 1.5 seconds",
      hi: "SOS बटन को 1.5 सेकंड तक दबाकर रखें",
      ta: "SOS பொத்தானை 1.5 விநாடிகள் அழுத்திப் பிடிக்கவும்",
      te: "SOS బటన్‌ను 1.5 సెకన్ల పాటు నొక్కి ఉంచండి",
      bn: "SOS বোতামটি 1.5 সেকেন্ড ধরে রাখুন",
      mr: "SOS बटण 1.5 सेकंद दाबून ठेवा",
    },
    shareLocation: {
      en: "Share your live location with family or emergency contacts",
      hi: "अपनी लाइव लोकेशन परिवार या आपातकालीन संपर्कों के साथ साझा करें",
      ta: "உங்கள் நேரடி இருப்பிடத்தை குடும்பம் அல்லது அவசர தொடர்புகளுடன் பகிரவும்",
      te: "మీ లైవ్ లొకేషన్‌ను కుటుంబం లేదా అత్యవసర సంపర్కాలతో పంచుకోండి",
      bn: "আপনার লাইভ লোকেশন পরিবার বা জরুরি যোগাযোগের সাথে শেয়ার করুন",
      mr: "तुमचे लाइव्ह लोकेशन कुटुंब किंवा आपत्कालीन संपर्कांशी शेअर करा",
    },
  };

  return texts[key][language];
}

export function sortEmergencyServicesByDistance(
  services: EmergencyService[],
  userLocation?: Coordinates
) {
  return services
    .map((service) => {
      const distanceKm =
        userLocation
          ? calculateDistanceKm(userLocation.lat, userLocation.lng, service.coordinates.lat, service.coordinates.lng)
          : service.distance_km ?? 0;

      return {
        ...service,
        distance_km: distanceKm,
        eta_minutes: service.eta_minutes ?? estimateEtaMinutes(distanceKm),
      };
    })
    .sort((left, right) => (left.distance_km ?? 0) - (right.distance_km ?? 0));
}
