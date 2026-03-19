"use client";

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Loader2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { usePostDetail } from '@app/hooks/usePostDetail';
import { Navbar } from '@app/components/Navbar';

export default function PostDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { post, comments, loading, error } = usePostDetail(id);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-zinc-400" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-zinc-500">
        <AlertCircle className="w-12 h-12 mb-4 opacity-20" />
        <p>{error || 'Post not found'}</p>
        <button 
          onClick={() => router.push('/')}
          className="mt-4 text-zinc-900 font-semibold hover:underline"
        >
          Go back to feed
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar onCreatePost={() => router.push('/')} />
      <main className="pt-20 pb-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto bg-white border border-zinc-200 rounded-sm overflow-hidden flex flex-col md:flex-row min-h-[600px]"
        >
          {/* Image Section */}
          <div className="flex-1 bg-black flex items-center justify-center">
            <img 
              src={post.imageUrl}
              alt={post.caption}
              className="max-w-full max-h-[80vh] object-contain"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Details Section */}
          <div className="w-full md:w-[400px] flex flex-col border-l border-zinc-200">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-100">
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => router.back()}
                  className="md:hidden p-1 -ml-1 hover:bg-zinc-100 rounded-full transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
                </button>
                <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500">
                  {post.author.charAt(0).toUpperCase()}
                </div>
                <span className="font-semibold text-sm">{post.author}</span>
              </div>
              <MoreHorizontal className="w-5 h-5 text-zinc-500 cursor-pointer" />
            </div>

            {/* Comments Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[400px] md:max-h-none">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500 shrink-0">
                  {post.author.charAt(0).toUpperCase()}
                </div>
                <div className="text-sm">
                  <span className="font-semibold mr-2">{post.author}</span>
                  {post.caption}
                  <div className="text-[10px] text-zinc-400 mt-1 uppercase tracking-wider">
                    {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                  </div>
                </div>
              </div>

              {comments.map((comment) => (
                <div key={comment.id} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs font-bold text-zinc-500 shrink-0">
                    {comment.author.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-sm">
                    <span className="font-semibold mr-2">{comment.author}</span>
                    {comment.text}
                    <div className="text-[10px] text-zinc-400 mt-1 uppercase tracking-wider">
                      {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                    </div>
                  </div>
                </div>
              ))}

              {comments.length === 0 && (
                <div className="text-center py-10 text-zinc-400 text-sm">
                  No comments yet.
                </div>
              )}
            </div>

            {/* Actions & Input */}
            <div className="p-4 border-t border-zinc-100">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <Heart className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
                  <MessageCircle className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
                  <Send className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
                </div>
                <Bookmark className="w-6 h-6 cursor-pointer hover:text-zinc-500 transition-colors" />
              </div>
              <div className="text-[10px] text-zinc-400 uppercase tracking-wider">
                {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
              </div>
            </div>

            <div className="p-4 border-t border-zinc-100 flex items-center gap-3">
              <input 
                type="text" 
                placeholder="Add a comment..." 
                className="flex-1 text-sm bg-transparent border-none focus:ring-0 outline-none"
              />
              <button className="text-sky-500 font-semibold text-sm disabled:opacity-50">
                Post
              </button>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
