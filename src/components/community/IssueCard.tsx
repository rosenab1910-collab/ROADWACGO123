"use client";

import { useState } from "react";
import { AlertTriangle, Bot, Check, MessageSquare, Send, Share2, ThumbsUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { RoadTypeBadge } from "@/components/ui/RoadTypeBadge";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import type { CommunityIssue } from "./community-types";
import { CommentSection } from "./CommentSection";
import { ShareButtons } from "./ShareButtons";
import { UpvoteButton } from "./UpvoteButton";

interface IssueCardProps {
  issue: CommunityIssue;
  language: string;
}

export function IssueCard({ issue, language }: IssueCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`mb-4 overflow-hidden rounded-3xl border bg-dark-700/80 transition-all duration-300 hover:border-secondary/30 ${
      issue.severity === "Critical" ? "border-danger/20" : "border-dark-600"
    }`}>
      <div className="flex items-center justify-between border-b border-dark-600 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-white">{issue.severity}</span>
          <span className="text-xs text-slate-600">• {issue.issue_type}</span>
          <RoadTypeBadge type={issue.road_type} />
        </div>

        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
          issue.status === "Resolved"
            ? "bg-primary/20 text-primary"
            : issue.status === "In Progress"
              ? "bg-secondary/20 text-secondary"
              : "bg-dark-600 text-slate-400"
        }`}>
          {issue.status}
        </span>
      </div>

      <div className="p-4">
        <div className="mb-3 flex items-center gap-3">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(issue.userName)}&background=random&color=fff&size=40`}
            alt={issue.userName}
            className="h-10 w-10 flex-shrink-0 rounded-full border-2 border-dark-600"
          />

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white">{issue.userName}</p>
              {issue.userBadge ? (
                <span className="rounded-full border border-amber-500/30 bg-amber-500/20 px-1.5 py-0.5 text-xs text-amber-400">
                  {issue.userBadge}
                </span>
              ) : null}
            </div>
            <p className="text-xs text-slate-500">
              {issue.location} • {issue.timeAgo}
            </p>
          </div>
        </div>

        <p className="mb-2 text-sm font-medium text-slate-300">🛣️ {issue.road_name}</p>

        <p className={`mb-3 text-sm leading-relaxed text-slate-400 ${
          !isExpanded && issue.description.length > 120 ? "line-clamp-2" : ""
        }`}>
          {issue.description}
        </p>

        {issue.description.length > 120 ? (
          <button
            onClick={() => setIsExpanded((value) => !value)}
            className="mb-3 text-xs text-secondary hover:underline"
          >
            {isExpanded ? "Show less" : "Read more"}
          </button>
        ) : null}

        {issue.photos?.length ? (
          <div className={`mb-3 grid gap-2 ${
            issue.photos.length === 1 ? "grid-cols-1" : issue.photos.length === 2 ? "grid-cols-2" : "grid-cols-3"
          }`}>
            {issue.photos.slice(0, 3).map((photo, index) => (
              <div key={`${photo}-${index}`} className="relative aspect-video overflow-hidden rounded-xl">
                <img src={photo} alt={`Issue photo ${index + 1}`} className="h-full w-full object-cover transition-transform duration-300 hover:scale-105" />
                {index === 2 && issue.photos.length > 3 ? (
                  <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/60">
                    <span className="text-lg font-bold text-white">+{issue.photos.length - 3}</span>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}

        {issue.aiAnalysis ? (
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-secondary/20 bg-secondary/10 px-3 py-2">
            <Bot className="h-4 w-4 flex-shrink-0 text-secondary" />
            <p className="text-xs text-secondary">🤖 AI detected: {issue.aiAnalysis}</p>
          </div>
        ) : null}
      </div>

      <div className="flex items-center justify-between px-4 pb-4">
        <div className="flex items-center gap-4">
          <UpvoteButton issue={issue} />

          <button
            onClick={() => setShowComments((value) => !value)}
            className="flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-white"
          >
            <MessageSquare className="h-4 w-4" />
            <span>{issue.commentCount}</span>
          </button>

          <ShareButtons issue={issue} language={language} />
        </div>

        <div className="flex gap-2">
          {issue.status !== "Resolved" ? (
            <button className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs text-slate-500 transition-colors hover:bg-amber-400/10 hover:text-amber-400">
              <Check className="h-3 w-3" />
              I see this too
              {issue.confirmCount > 0 ? <span className="ml-1">({issue.confirmCount})</span> : null}
            </button>
          ) : (
            <button className="flex items-center gap-1 rounded-xl px-3 py-2 text-xs text-slate-500 transition-colors hover:bg-danger/10 hover:text-danger">
              <AlertTriangle className="h-3 w-3" />
              Not fixed
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showComments ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-dark-600"
          >
            <CommentSection issueId={issue.id} language={language} />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
