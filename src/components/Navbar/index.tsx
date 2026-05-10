"use client";

import React from "react";
import Link from "next/link";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { alpha, useTheme } from "@mui/material/styles";
import { PlusSquare, Home, Search, Heart, User } from "lucide-react";
import { AppLogo } from "../AppLogo";
import type { NavbarProps } from "./props";

export function Navbar({ onCreatePost }: NavbarProps) {
  const theme = useTheme();

  return (
    <AppBar
      position="fixed"
      color="inherit"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: "divider",
        zIndex: (t) => t.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1280,
          width: "100%",
          mx: "auto",
          px: { xs: 2, sm: 2 },
          minHeight: { xs: 56, sm: 64 },
        }}
      >
        <Box component={Link} href="/" sx={{ display: "flex", alignItems: "center", gap: 1, textDecoration: "none", color: "inherit" }}>
          <AppLogo sx={{ width: 28, height: 28 }} />
          <Typography
            variant="h6"
            component="span"
            sx={{
              display: { xs: "none", sm: "block" },
              fontFamily: "var(--font-serif), serif",
              fontStyle: "italic",
              fontWeight: 700,
            }}
          >
            Mini Instagram
          </Typography>
        </Box>

        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            ml: 3,
            px: 1.5,
            py: 0.75,
            borderRadius: 2,
            border: 1,
            borderColor: "divider",
            bgcolor: (t) => alpha(t.palette.text.primary, 0.04),
            width: 288,
            transition: (t) =>
              t.transitions.create(["background-color", "border-color"], {
                duration: t.transitions.duration.shorter,
              }),
            "&:focus-within": {
              bgcolor: "background.paper",
              borderColor: "divider",
            },
          }}
        >
          <Search size={16} color={theme.palette.text.secondary} />
          <InputBase
            placeholder="Search"
            sx={{
              ml: 1,
              flex: 1,
              fontSize: 14,
              "& input::placeholder": {
                color: "text.secondary",
                opacity: 1,
              },
            }}
            inputProps={{ "aria-label": "search" }}
          />
        </Box>

        <Box sx={{ flexGrow: 1 }} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <IconButton component={Link} href="/" size="medium" aria-label="Home" sx={{ "&:hover": { transform: "scale(1.08)" } }}>
            <Home size={22} />
          </IconButton>
          <IconButton onClick={onCreatePost} size="medium" aria-label="Create post" sx={{ "&:hover": { transform: "scale(1.08)" } }}>
            <PlusSquare size={22} />
          </IconButton>
          <IconButton size="medium" aria-label="Activity" sx={{ "&:hover": { transform: "scale(1.08)" } }}>
            <Heart size={22} />
          </IconButton>
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              bgcolor: "action.hover",
              border: 1,
              borderColor: "divider",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
            }}
          >
            <User size={18} style={{ color: theme.palette.text.secondary }} />
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
