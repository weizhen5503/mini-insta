"use client";

import React from "react";
import { AlertCircle, RefreshCw, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import { usePosts } from "@app/hooks/usePosts";
import { PostCard } from "../PostCard";
import { PostSkeleton } from "../Skeleton";
import type { FeedProps } from "./props";

export function Feed({ onCreatePost }: FeedProps) {
  const { posts, loading, error, refresh } = usePosts();
  const isAuthError = Boolean(error && (error.includes("401") || /unauthorized/i.test(error)));

  if (loading && posts.length === 0) {
    return (
      <div className="max-w-5xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <PostSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {posts.length === 0 && !loading && (
          <div className="empty-state">
            <div className="empty-card">
              <div className="empty-badge">
                {isAuthError ? <AlertCircle className="w-6 h-6 text-zinc-500" /> : <ImageIcon className="w-6 h-6 text-zinc-500" />}
              </div>
              <p className="empty-title">{isAuthError ? "Session required" : "Welcome to Mini Instagram"}</p>
              <p className="empty-subtitle">
                {isAuthError
                  ? "Your session expired or the API key is missing. Please sign in again and refresh."
                  : "Share your first photo, follow friends, and start your feed."}
              </p>
              <div className="empty-actions">
                <button onClick={refresh} className="btn btn-primary">
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={onCreatePost}
                  className="btn btn-ghost border bg-white empty-cta-secondary"
                  disabled={!onCreatePost}
                >
                  Tap + to create
                </button>
              </div>
              {!isAuthError && <p className="empty-hint">Tip: start by creating your first post.</p>}
            </div>
          </div>
        )}

        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <PostCard post={post} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

