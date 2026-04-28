"use client";

import type { CommunityComment } from "./community-types";

interface CommentProps {
  comment: CommunityComment;
}

export function Comment({ comment }: CommentProps) {
  return (
    <div className="flex gap-3">
      <img
        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(comment.userName)}&background=random&color=fff&size=32`}
        alt={comment.userName}
        className="h-8 w-8 flex-shrink-0 rounded-full"
      />

      <div className="flex-1">
        <div className="rounded-2xl bg-dark-800 px-3 py-2">
          <p className="mb-1 text-xs font-semibold text-white">
            {comment.userName}
            {comment.isOfficer ? (
              <span className="ml-2 rounded-full border border-secondary/30 bg-secondary/20 px-1.5 py-0.5 text-xs text-secondary">
                🏛️ Officer
              </span>
            ) : null}
          </p>
          <p className="text-sm text-slate-300">{comment.text}</p>
        </div>

        <div className="mt-1 flex items-center gap-3 px-1">
          <span className="text-xs text-slate-600">{comment.timeAgo}</span>
          <button className="text-xs text-slate-500 transition-colors hover:text-primary">Like</button>
          <button className="text-xs text-slate-500 transition-colors hover:text-slate-300">Reply</button>
        </div>
      </div>
    </div>
  );
}
