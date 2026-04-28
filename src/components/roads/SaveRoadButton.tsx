'use client';

import { useEffect, useState } from 'react';

type SaveRoadButtonProps = {
  roadId: string;
  roadName: string;
};

const STORAGE_KEY = 'road_watch_saved_roads';

function readSaved(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export default function SaveRoadButton({ roadId, roadName }: SaveRoadButtonProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(readSaved().includes(roadId));
  }, [roadId]);

  const toggleSaved = () => {
    const current = new Set(readSaved());

    if (current.has(roadId)) {
      current.delete(roadId);
      setSaved(false);
    } else {
      current.add(roadId);
      setSaved(true);
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(current)));
  };

  return (
    <button
      type="button"
      onClick={toggleSaved}
      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
      aria-pressed={saved}
    >
      {saved ? `Saved: ${roadName}` : 'Save road'}
    </button>
  );
}