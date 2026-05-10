"use client";

import React, { useState } from "react";
import Link from "next/link";
import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { Plus, Home as HomeIcon } from "lucide-react";
import { Navbar } from "@app/components/Navbar";
import { Feed } from "@app/components/Feed";
import { CreatePostModal } from "@app/components/CreatePostModal";

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleCreateSuccess = () => {
    window.location.reload();
  };

  return (
    <Box sx={{ minHeight: "100vh", pb: { xs: 8, md: 0 } }}>
      <Navbar onCreatePost={() => setIsCreateModalOpen(true)} />

      <Box component="main" sx={{ pt: "80px", pb: { xs: 6, md: 4 } }}>
        <Feed onCreatePost={() => setIsCreateModalOpen(true)} />
      </Box>

      <CreatePostModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreateSuccess}
      />

      <BottomNavigation
        showLabels
        sx={{
          display: { xs: "flex", md: "none" },
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: (t) => t.zIndex.appBar - 1,
          borderTop: 1,
          borderColor: "divider",
          height: 48,
          pt: 0.5,
        }}
      >
        <BottomNavigationAction label="Home" icon={<HomeIcon size={22} />} component={Link} href="/" />
        <BottomNavigationAction label="Create" icon={<Plus size={22} />} onClick={() => setIsCreateModalOpen(true)} />
        <BottomNavigationAction
          label=""
          icon={
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                bgcolor: "action.hover",
                border: 1,
                borderColor: "divider",
              }}
            />
          }
          sx={{ "& .MuiBottomNavigationAction-label": { display: "none" } }}
        />
      </BottomNavigation>
    </Box>
  );
}
