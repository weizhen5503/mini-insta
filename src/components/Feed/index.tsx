"use client";

import React from "react";
import { AlertCircle, RefreshCw, Image as ImageIcon } from "lucide-react";
import { motion } from "motion/react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { usePosts } from "@app/hooks/usePosts";
import { PostCard } from "../PostCard";
import { PostSkeleton } from "../Skeleton";
import type { FeedProps } from "./props";

export function Feed({ onCreatePost }: FeedProps) {
  const { posts, loading, error, refresh } = usePosts();
  const isAuthError = Boolean(error && (error.includes("401") || /unauthorized/i.test(error)));

  if (loading && posts.length === 0) {
    return (
      <Box sx={{ maxWidth: 1280, mx: "auto", py: 4, px: 2 }}>
        <Grid container spacing={3}>
          {Array.from({ length: 8 }).map((_, i) => (
            <Grid key={i} size={{ xs: 12, sm: 6, lg: 3 }}>
              <PostSkeleton />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  return (
    <Box sx={{ maxWidth: 1280, mx: "auto", py: 4, px: 2 }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ width: "100%" }}>
      <Grid container spacing={3}>
        {posts.length === 0 && !loading && (
          <Grid size={12}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "60vh",
                px: 2,
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  maxWidth: 440,
                  width: "100%",
                  p: { xs: 4, sm: 5 },
                  textAlign: "center",
                  borderRadius: 4,
                  border: 1,
                  borderColor: "divider",
                }}
              >
                <Box
                  sx={{
                    mx: "auto",
                    mb: 2,
                    width: 56,
                    height: 56,
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    bgcolor: "action.hover",
                    border: 1,
                    borderColor: "divider",
                  }}
                >
                  {isAuthError ? <AlertCircle size={24} /> : <ImageIcon size={24} />}
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 600, letterSpacing: "-0.02em" }}>
                  {isAuthError ? "Session required" : "Welcome to Mini Instagram"}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  {isAuthError
                    ? "Your session expired or the API key is missing. Please sign in again and refresh."
                    : "Share your first photo, follow friends, and start your feed."}
                </Typography>
                <Stack direction="row" spacing={1.5} sx={{ mt: 3, justifyContent: "center", flexWrap: "wrap" }}>
                  <Button variant="contained" color="primary" onClick={refresh} startIcon={<RefreshCw size={16} />}>
                    Refresh
                  </Button>
                  <Button variant="outlined" onClick={onCreatePost} disabled={!onCreatePost}>
                    Tap + to create
                  </Button>
                </Stack>
                {!isAuthError && (
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: "block" }}>
                    Tip: start by creating your first post.
                  </Typography>
                )}
              </Paper>
            </Box>
          </Grid>
        )}

        {posts.map((post, index) => (
          <Grid key={post.id} size={{ xs: 12, sm: 6, lg: 3 }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <PostCard post={post} />
            </motion.div>
          </Grid>
        ))}
      </Grid>
      </motion.div>
    </Box>
  );
}
