"use client";

import React from "react";
import Box from "@mui/material/Box";
import type { AppLogoProps } from "./props";

export function AppLogo({ sx, title = "Mini Instagram" }: AppLogoProps) {
  return (
    <Box
      component="svg"
      viewBox="0 0 64 64"
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
      sx={{ display: "block", flexShrink: 0, ...sx }}
    >
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22c55e" />
          <stop offset="0.55" stopColor="#06b6d4" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>

      <rect x="6" y="6" width="52" height="52" rx="16" fill="url(#mg)" />

      <path
        d="M18 43V22.5c0-2 2.4-3 3.8-1.6l7.2 7.2 7.2-7.2c1.4-1.4 3.8-.4 3.8 1.6V43"
        fill="none"
        stroke="white"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="46" cy="20" r="2.6" fill="white" opacity="0.95" />
    </Box>
  );
}
