import { useState, useEffect, useCallback } from 'react';
import { Post, Comment, CommentResponse } from '../types';
import { apiFetch } from '../api/client';

export function usePostDetail(postId: string | undefined) {
  const [post, setPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDetail = useCallback(async () => {
    if (!postId) return;
    setLoading(true);
    try {
      const [postData, commentsData] = await Promise.all([
        apiFetch<Post>(`/posts/${postId}`),
        apiFetch<CommentResponse>(`/comments/${postId}`)
      ]);
      setPost(postData);
      setComments(commentsData.items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch post details');
    } finally {
      setLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchDetail();
  }, [fetchDetail]);

  return { post, comments, loading, error, refresh: fetchDetail };
}
