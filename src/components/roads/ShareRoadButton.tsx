'use client';

type ShareRoadButtonProps = {
  roadId: string;
  roadName: string;
};

export default function ShareRoadButton({ roadId, roadName }: ShareRoadButtonProps) {
  const handleShare = async () => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/roads/${roadId}` : `/roads/${roadId}`;
    const data = { title: roadName, text: `Check out ${roadName}`, url };

    if (navigator.share) {
      await navigator.share(data);
      return;
    }

    await navigator.clipboard.writeText(url);
  };

  return (
    <button
      type="button"
      onClick={() => void handleShare()}
      className="rounded-full border border-sky-400/30 bg-sky-500/15 px-4 py-2 text-sm font-medium text-sky-100 transition hover:bg-sky-500/25"
    >
      Share
    </button>
  );
}