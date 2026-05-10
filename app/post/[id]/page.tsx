"use client";

import React from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { formatDistanceToNow } from "date-fns";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, AlertCircle } from "lucide-react";
import { motion } from "motion/react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { usePostDetail } from "@app/hooks/usePostDetail";
import { Navbar } from "@app/components/Navbar";

export default function PostDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { post, comments, loading, error } = usePostDetail(id);

  if (loading) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "60vh" }}>
        <CircularProgress size={32} sx={{ color: "text.disabled" }} />
      </Box>
    );
  }

  if (error || !post) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "60vh", color: "text.secondary" }}>
        <AlertCircle size={48} style={{ opacity: 0.2, marginBottom: 16 }} />
        <Typography>{error || "Post not found"}</Typography>
        <Button component={Link} href="/" sx={{ mt: 2 }} variant="text" color="inherit">
          Go back to feed
        </Button>
      </Box>
    );
  }

  const avatarSx = {
    width: 32,
    height: 32,
    fontSize: 12,
    fontWeight: 700 as const,
    bgcolor: "action.hover",
    color: "text.secondary",
    border: 1,
    borderColor: "divider",
  };

  return (
    <Box sx={{ minHeight: "100vh" }}>
      <Navbar onCreatePost={() => router.push("/")} />
      <Box component="main" sx={{ pt: "80px", pb: 4, px: 2 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <Paper
            elevation={0}
            sx={{
              maxWidth: 1280,
              mx: "auto",
              overflow: "hidden",
              display: "flex",
              flexDirection: { xs: "column", md: "row" },
              minHeight: 600,
              border: 1,
              borderColor: "divider",
              borderRadius: 0.5,
            }}
          >
            <Box sx={{ flex: 1, bgcolor: "black", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Box
                component="img"
                src={post.imageUrl}
                alt={post.caption}
                referrerPolicy="no-referrer"
                sx={{ maxWidth: "100%", maxHeight: { xs: 360, md: "80vh" }, objectFit: "contain", display: "block" }}
              />
            </Box>

            <Box sx={{ width: { xs: "100%", md: 400 }, display: "flex", flexDirection: "column", borderLeft: { md: 1 }, borderColor: "divider" }}>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2, borderBottom: 1, borderColor: "divider" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                  <IconButton
                    onClick={() => router.back()}
                    aria-label="Back"
                    size="small"
                    sx={{
                      ml: -0.5,
                      display: { xs: "inline-flex", md: "none" },
                      "&:hover": { bgcolor: "action.hover" },
                    }}
                  >
                    <Box component="svg" width={24} height={24} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </Box>
                  </IconButton>
                  <Avatar sx={avatarSx}>{post.author.charAt(0).toUpperCase()}</Avatar>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {post.author}
                  </Typography>
                </Box>
                <MoreHorizontal size={20} style={{ cursor: "pointer", opacity: 0.65 }} />
              </Box>

              <Box sx={{ flex: 1, overflow: "auto", p: 2, display: "flex", flexDirection: "column", gap: 2, maxHeight: { xs: 400, md: "none" } }}>
                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Avatar sx={{ ...avatarSx, flexShrink: 0 }}>{post.author.charAt(0).toUpperCase()}</Avatar>
                  <Box>
                    <Typography variant="body2" component="div">
                      <Typography component="span" sx={{ fontWeight: 600, mr: 1 }}>
                        {post.author}
                      </Typography>
                      {post.caption}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, display: "block", mt: 0.5 }}>
                      {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                    </Typography>
                  </Box>
                </Box>

                {comments.map((comment) => (
                  <Box key={comment.id} sx={{ display: "flex", gap: 1.5 }}>
                    <Avatar sx={{ ...avatarSx, flexShrink: 0 }}>{comment.author.charAt(0).toUpperCase()}</Avatar>
                    <Box>
                      <Typography variant="body2" component="div">
                        <Typography component="span" sx={{ fontWeight: 600, mr: 1 }}>
                          {comment.author}
                        </Typography>
                        {comment.text}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10, display: "block", mt: 0.5 }}>
                        {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                      </Typography>
                    </Box>
                  </Box>
                ))}

                {comments.length === 0 && (
                  <Typography align="center" color="text.secondary" variant="body2" sx={{ py: 5 }}>
                    No comments yet.
                  </Typography>
                )}
              </Box>

              <Box sx={{ p: 2, borderTop: 1, borderColor: "divider" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <IconButton size="small" aria-label="Like" sx={{ "&:hover": { color: "text.secondary" } }}>
                      <Heart size={22} />
                    </IconButton>
                    <IconButton size="small" aria-label="Comment" sx={{ "&:hover": { color: "text.secondary" } }}>
                      <MessageCircle size={22} />
                    </IconButton>
                    <IconButton size="small" aria-label="Share" sx={{ "&:hover": { color: "text.secondary" } }}>
                      <Send size={22} />
                    </IconButton>
                  </Box>
                  <IconButton size="small" aria-label="Save" sx={{ "&:hover": { color: "text.secondary" } }}>
                    <Bookmark size={22} />
                  </IconButton>
                </Box>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10 }}>
                  {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                </Typography>
              </Box>

              <Box sx={{ p: 2, borderTop: 1, borderColor: "divider", display: "flex", alignItems: "center", gap: 1.5 }}>
                <InputBase placeholder="Add a comment..." fullWidth sx={{ fontSize: 14 }} inputProps={{ "aria-label": "Add a comment" }} />
                <Button color="secondary" sx={{ fontWeight: 600, textTransform: "none" }} disabled>
                  Post
                </Button>
              </Box>
            </Box>
          </Paper>
        </motion.div>
      </Box>
    </Box>
  );
}
