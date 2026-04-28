"use client";

import { useState } from "react";
import { Copy, MessageCircle, Share2, Twitter } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { CommunityIssue } from "./community-types";

interface ShareButtonsProps {
  issue: CommunityIssue;
  language: string;
}

const appUrl = "https://roadwatch.in";

export function ShareButtons({ issue, language }: ShareButtonsProps) {
  const [showMenu, setShowMenu] = useState(false);

  const shareText = {
    en: `🚨 Road issue reported on RoadWatch!
${issue.severity} severity: ${issue.issue_type}
📍 ${issue.road_name}, ${issue.location}
⬆️ ${issue.upvotes} citizens upvoted this

Help get this fixed: ${appUrl}/community/${issue.id}
#RoadWatch #${issue.location.replace(", ", "")}`,

    hi: `🚨 रोडवॉच पर सड़क समस्या रिपोर्ट!
${issue.issue_type}: ${issue.road_name}
📍 ${issue.location}
⬆️ ${issue.upvotes} नागरिकों ने अपवोट किया

इसे ठीक करवाने में मदद करें: ${appUrl}/community/${issue.id}`,

    ta: `🚨 ரோட்வாட்சில் சாலை சிக்கல்!
${issue.issue_type}: ${issue.road_name}
📍 ${issue.location}
⬆️ ${issue.upvotes} குடிமக்கள் ஆதரித்தனர்`,
  };

  const text = shareText[language as keyof typeof shareText] || shareText.en;

  return (
    <div className="relative">
      <button
        onClick={() => setShowMenu((value) => !value)}
        className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
      >
        <Share2 className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {showMenu ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: -10 }}
            className="absolute bottom-full left-0 z-50 mb-2 min-w-[160px] rounded-2xl border border-dark-600 bg-dark-700 p-2 shadow-card"
          >
            <button
              onClick={() => {
                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`);
                setShowMenu(false);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-300 transition-colors hover:bg-dark-600"
            >
              <MessageCircle className="h-4 w-4 text-green-400" />
              WhatsApp
            </button>

            <button
              onClick={() => {
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`);
                setShowMenu(false);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-300 transition-colors hover:bg-dark-600"
            >
              <Twitter className="h-4 w-4 text-blue-400" />
              Twitter/X
            </button>

            <button
              onClick={async () => {
                await navigator.clipboard.writeText(`${appUrl}/community/${issue.id}`);
                setShowMenu(false);
              }}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-slate-300 transition-colors hover:bg-dark-600"
            >
              <Copy className="h-4 w-4 text-slate-400" />
              Copy Link
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
