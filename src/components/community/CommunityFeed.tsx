"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, MapPin, MessageSquare, Plus, ThumbsUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { communityIssues } from "@/data/community";
import { RoadTypeBadge } from "@/components/ui/RoadTypeBadge";
import { SeverityBadge } from "@/components/ui/SeverityBadge";
import type { CommunityIssue } from "./community-types";
import { IssueCard } from "./IssueCard";
import { TrendingIssues } from "./TrendingIssues";

interface CommunityFeedProps {
  language: import("@/types").Language;
}

export function CommunityFeed({ language }: CommunityFeedProps) {
  const [issues, setIssues] = useState<CommunityIssue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const lastIssueRef = useRef<HTMLDivElement | null>(null);

  const pageSize = 6;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIssues(communityIssues.slice(0, pageSize));
      setIsLoading(false);
    }, 300);

    return () => window.clearTimeout(timer);
  }, []);

  const loadMore = () => {
    const nextPage = page + 1;
    const nextSlice = communityIssues.slice(0, nextPage * pageSize);
    setIssues(nextSlice);
    setPage(nextPage);
    setHasMore(nextSlice.length < communityIssues.length);
    setIsLoading(false);
  };

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && hasMore && !isLoading) {
          loadMore();
        }
      },
      { threshold: 0.1 },
    );

    if (lastIssueRef.current) {
      observerRef.current.observe(lastIssueRef.current);
    }

    return () => observerRef.current?.disconnect();
  }, [hasMore, isLoading, issues.length]);

  const currentUser = null;

  return (
    <div className="mx-auto max-w-2xl px-4 py-4">
      <motion.button
        onClick={() => setShowCreateModal(true)}
        whileTap={{ scale: 0.98 }}
        className="mb-6 flex w-full items-center gap-3 rounded-2xl border border-dark-600 bg-dark-700 p-4 text-left transition-colors hover:border-secondary/30"
      >
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-secondary/20 text-secondary">
          <Plus className="h-5 w-5" />
        </div>

        <span className="flex-1 text-slate-500">
          {currentUser ? `${currentUser} share a road issue or update` : "Share a road issue or update"}
        </span>

        <div className="flex gap-2 text-slate-500">
          <MapPin className="h-4 w-4" />
          <MessageSquare className="h-4 w-4" />
          <ThumbsUp className="h-4 w-4" />
        </div>
      </motion.button>

      <TrendingIssues language={language} />

      <AnimatePresence>
        {issues.map((issue, index) => (
          <motion.div
            key={issue.id}
            ref={index === issues.length - 1 ? lastIssueRef : null}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98 }}
          >
            <IssueCard issue={issue} language={language} />
          </motion.div>
        ))}
      </AnimatePresence>

      {isLoading && (
        <div className="flex justify-center py-6">
          <Loader2 className="h-6 w-6 animate-spin text-secondary" />
        </div>
      )}

      {!hasMore && !isLoading && (
        <div className="py-8 text-center">
          <p className="text-sm text-slate-500">You've seen all issues 🎉</p>
          <p className="mt-1 text-xs text-slate-600">Be the first to report something new</p>
        </div>
      )}
    </div>
  );
}
