"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Comment } from "./Comment";
import type { CommunityComment } from "./community-types";

interface CommentSectionProps {
  issueId: string;
  language: string;
}

const initialComments: CommunityComment[] = [
  { id: "c1", userName: "Officer Rao", text: "Inspection scheduled for tomorrow morning.", timeAgo: "10 min ago", isOfficer: true },
  { id: "c2", userName: "Asha Devi", text: "Upvoted. This stretch is very dangerous after dark.", timeAgo: "25 min ago" },
];

export function CommentSection({ issueId }: CommentSectionProps) {
  const [comments, setComments] = useState<CommunityComment[]>(initialComments);
  const [newComment, setNewComment] = useState("");

  const submitComment = () => {
    if (!newComment.trim()) return;

    setComments((current) => [
      ...current,
      {
        id: `${issueId}-${Date.now()}`,
        userName: "You",
        text: newComment.trim(),
        timeAgo: "just now",
      },
    ]);
    setNewComment("");
  };

  return (
    <div className="p-4">
      <div className="mb-4 space-y-3">
        {comments.map((comment) => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>

      <div className="flex gap-2">
        <img
          src={`https://ui-avatars.com/api/?name=You&background=random&color=fff&size=32`}
          alt="You"
          className="h-8 w-8 flex-shrink-0 rounded-full"
        />

        <div className="flex flex-1 gap-2">
          <input
            value={newComment}
            onChange={(event) => setNewComment(event.target.value)}
            placeholder="Add a comment..."
            onKeyDown={(event) => {
              if (event.key === "Enter") submitComment();
            }}
            className="flex-1 rounded-xl border border-dark-600 bg-dark-800 px-3 py-2 text-sm text-white placeholder:text-slate-600 focus:border-secondary"
          />

          <button
            onClick={submitComment}
            disabled={!newComment.trim()}
            className="rounded-xl bg-secondary p-2 text-white transition-colors hover:bg-secondary/90 disabled:opacity-40"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
