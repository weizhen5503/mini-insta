import React from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Skeleton from "@mui/material/Skeleton";
import type { SkeletonProps } from "./props";

export function SkeletonBlock({ sx }: SkeletonProps) {
  return <Skeleton variant="rounded" sx={{ bgcolor: "action.hover", ...sx }} />;
}

export function PostSkeleton() {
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
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, p: 1.5 }}>
        <Skeleton variant="circular" width={32} height={32} sx={{ bgcolor: "action.hover" }} />
        <Skeleton variant="rounded" width={96} height={16} sx={{ bgcolor: "action.hover" }} />
      </Box>
      <Skeleton variant="rounded" sx={{ aspectRatio: "1", bgcolor: "action.hover", borderRadius: 0 }} />
      <Box sx={{ p: 1.5 }}>
        <Box sx={{ display: "flex", gap: 2, mb: 1 }}>
          <Skeleton variant="rounded" width={24} height={24} sx={{ bgcolor: "action.hover" }} />
          <Skeleton variant="rounded" width={24} height={24} sx={{ bgcolor: "action.hover" }} />
          <Skeleton variant="rounded" width={24} height={24} sx={{ bgcolor: "action.hover" }} />
        </Box>
        <Skeleton variant="text" sx={{ bgcolor: "action.hover", mb: 0.5 }} />
        <Skeleton variant="text" width="66%" sx={{ bgcolor: "action.hover" }} />
      </Box>
    </Paper>
  );
}
