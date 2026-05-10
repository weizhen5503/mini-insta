"use client";

import React from "react";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { PostCardProps } from "./props";

export function PostCard({ post }: PostCardProps) {
  return (
    <Paper
      elevation={0}
      sx={{
        mb: 2,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        borderRadius: 0.5,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: 12,
              fontWeight: 700,
              bgcolor: "action.hover",
              color: "text.secondary",
              border: 1,
              borderColor: "divider",
            }}
          >
            {post.author.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {post.author}
          </Typography>
        </Box>
        <MoreHorizontal size={20} style={{ opacity: 0.7, cursor: "pointer" }} />
      </Box>

      <Typography variant="body2" sx={{ px: 1.5, pb: 1.5 }}>
        {post.caption}
      </Typography>

      <Box component={Link} href={`/post/${post.id}`} sx={{ display: "block", textDecoration: "none", color: "inherit" }}>
        <Box
          sx={{
            width: "100%",
            aspectRatio: "1",
            bgcolor: "action.hover",
            overflow: "hidden",
            "& img": {
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: (t) => t.transitions.create("transform", { duration: 500 }),
            },
            "&:hover img": {
              transform: "scale(1.05)",
            },
          }}
        >
          <img src={post.imageUrl} alt={post.caption} referrerPolicy="no-referrer" />
        </Box>
      </Box>

      <Box sx={{ p: 1.5 }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <IconButton size="small" aria-label="Like" sx={{ "&:hover": { color: "text.secondary" } }}>
              <Heart size={22} />
            </IconButton>
            <Box component={Link} href={`/post/${post.id}`} sx={{ display: "inline-flex", color: "inherit", textDecoration: "none" }}>
              <IconButton size="small" aria-label="Comment" sx={{ "&:hover": { color: "text.secondary" } }}>
                <MessageCircle size={22} />
              </IconButton>
            </Box>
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
    </Paper>
  );
}
