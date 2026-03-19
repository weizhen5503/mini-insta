"use client";

import React from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import type { PostCardProps } from "./props";

export function PostCard({ post }: PostCardProps) {
  return (
    <div className="bg-white border border-zinc-200 rounded-sm mb-4 overflow-hidden">
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500">
            {post.author.charAt(0).toUpperCase()}
          </div>
          <span className="font-semibold text-sm">{post.author}</span>
        </div>
        <MoreHorizontal className="w-5 h-5 text-zinc-500 cursor-pointer" />
      </div>
    <div className="text-sm p-3">
      {post.caption}
    </div>
      <Link href={`/post/${post.id}`}>
        <div className="aspect-square bg-zinc-100 overflow-hidden">
          <img
            src={post.imageUrl}
            alt={post.caption}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
      </Link>

      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <Heart className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
            <Link href={`/post/${post.id}`}>
              <MessageCircle className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
            </Link>
            <Send className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
          </div>
          <Bookmark className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
        </div>

        <div className="text-[10px] text-zinc-500 uppercase mt-2 tracking-wider">
          {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
        </div>
      </div>
    </div>
  );
}

