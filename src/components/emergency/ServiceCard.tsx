"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Navigation, Phone, Share2 } from "lucide-react";
import type { EmergencyService } from "@/types";

type ServiceCardProps = {
  service: EmergencyService;
  rank: number;
  onShare?: (service: EmergencyService) => void;
};

export function ServiceCard({ service, rank, onShare }: ServiceCardProps) {
  const isClosest = rank === 1;
  const distance = service.distance_km ?? 0;
  const distanceLabel = distance < 1 ? `${Math.round(distance * 1000)}m` : `${distance.toFixed(1)} km`;

  const distanceColor =
    distance < 2 ? "text-emerald-400" : distance < 5 ? "text-amber-400" : "text-red-400";

  const typeIcon =
    service.type === "Trauma Centre"
      ? "🏥"
      : service.type === "Ambulance"
        ? "🚑"
        : service.type === "Police"
          ? "👮"
          : "🔧";

  const typeBg =
    service.type === "Trauma Centre"
      ? "bg-red-500/20"
      : service.type === "Ambulance"
        ? "bg-emerald-500/20"
        : service.type === "Police"
          ? "bg-blue-500/20"
          : "bg-amber-500/20";

  return (
    <div
      className={`rounded-3xl border-2 p-5 transition-all duration-300 ${
        isClosest ? "border-emerald-500/50 bg-emerald-500/5 shadow-[0_0_20px_rgba(0,200,150,0.1)]" : "border-slate-700 bg-slate-900/80 hover:border-slate-500"
      }`}
    >
      {isClosest && (
        <div className="mb-3 flex items-center gap-2">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1 text-xs font-bold text-emerald-400">
            ⭐ NEAREST
          </span>
          <span className="text-xs text-slate-500">Recommended</span>
        </div>
      )}

      <div className="flex items-start gap-4">
        <div className={`flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl ${typeBg}`}>
          <span className="text-3xl">{typeIcon}</span>
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="mb-1 text-lg font-bold leading-tight text-white">{service.name}</h3>

          <p className="mb-2 flex items-center gap-1 text-sm text-slate-400">
            <MapPin className="h-3 w-3 flex-shrink-0" />
            <span className="truncate">{service.address}</span>
          </p>

          <div className="mb-3 flex flex-wrap items-center gap-3">
            <span className={`flex items-center gap-1 font-bold text-lg ${distanceColor}`}>
              <Navigation className="h-4 w-4" />
              {distanceLabel}
            </span>

            {service.eta_minutes !== undefined && (
              <span className="flex items-center gap-1 text-sm text-slate-400">
                <Clock className="h-3 w-3" />
                ~{service.eta_minutes} min
              </span>
            )}

            {service.is_24_7 && (
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-xs text-emerald-400">
                24/7
              </span>
            )}

            {service.is_free && (
              <span className="rounded-full border border-cyan-500/30 bg-cyan-500/20 px-2 py-0.5 text-xs text-cyan-400">
                FREE
              </span>
            )}
          </div>

          {service.specialization?.length ? (
            <div className="mb-3 flex flex-wrap gap-1">
              {service.specialization.map((spec) => (
                <span key={spec} className="rounded-full border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                  {spec}
                </span>
              ))}
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <motion.a
              href={`tel:${service.phone}`}
              whileTap={{ scale: 0.95 }}
              className="flex h-16 flex-1 items-center justify-center gap-2 rounded-2xl bg-red-500 px-4 text-center text-lg font-bold text-white shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all duration-200 hover:bg-red-500/90 active:scale-95"
            >
              <Phone className="h-5 w-5" />
              CALL NOW
            </motion.a>

            <motion.a
              href={`https://maps.google.com/maps?daddr=${service.coordinates.lat},${service.coordinates.lng}`}
              target="_blank"
              rel="noreferrer"
              whileTap={{ scale: 0.95 }}
              className="flex h-16 items-center justify-center gap-2 rounded-2xl border border-slate-700 bg-slate-800 px-5 font-medium text-slate-200 transition-all duration-200 hover:bg-slate-700 hover:text-white active:scale-95"
            >
              <Navigation className="h-5 w-5" />
              Directions
            </motion.a>

            <motion.button
              onClick={() => onShare?.(service)}
              whileTap={{ scale: 0.95 }}
              className="flex h-16 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800 px-4 text-slate-300 transition-colors hover:text-white"
              aria-label="Share service"
            >
              <Share2 className="h-5 w-5" />
            </motion.button>
          </div>

          <p className="mt-2 text-center font-mono text-sm text-slate-500">{service.phone}</p>
        </div>
      </div>
    </div>
  );
}
