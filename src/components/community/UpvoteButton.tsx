"use client";

import { useState } from "react";
import { ThumbsUp } from "lucide-react";
import { motion } from "framer-motion";
import type { CommunityIssue } from "./community-types";

interface UpvoteButtonProps {
  issue: CommunityIssue;
}

export function UpvoteButton({ issue }: UpvoteButtonProps) {
  const [isUpvoted, setIsUpvoted] = useState(issue.userUpvoted);
  const [upvotes, setUpvotes] = useState(issue.upvotes);

  const handleUpvote = async () => {
    const nextState = !isUpvoted;
    setIsUpvoted(nextState);
    setUpvotes((current) => (nextState ? current + 1 : current - 1));
    navigator.vibrate?.(nextState ? [50] : [30, 30]);
  };

  return (
    <motion.button
      onClick={handleUpvote}
      whileTap={{ scale: 0.85 }}
      className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 ${
        isUpvoted
          ? "border-primary/50 bg-primary/20 text-primary"
          : "border-dark-500 bg-dark-600 text-slate-400 hover:border-slate-400 hover:text-white"
      }`}
    >
      <motion.div animate={isUpvoted ? { scale: [1, 1.4, 1], rotate: [0, -10, 10, 0] } : {}}>
        <ThumbsUp className={`h-4 w-4 ${isUpvoted ? "fill-primary" : ""}`} />
      </motion.div>
      <span>{upvotes}</span>
      {upvotes > 10 ? (
        <span className="text-xs opacity-70">
          {upvotes > 100 ? "viral 🔥" : upvotes > 50 ? "trending" : ""}
        </span>
      ) : null}
    </motion.button>
  );
}
