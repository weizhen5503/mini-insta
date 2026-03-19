"use client";

import React from "react";
import Link from "next/link";
import { PlusSquare, Home, Search, Heart, User } from "lucide-react";
import { AppLogo } from "../AppLogo";
import type { NavbarProps } from "./props";

export function Navbar({ onCreatePost }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-zinc-200 z-50 flex items-center justify-center px-4">
      <div className="max-w-5xl w-full flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <AppLogo className="w-7 h-7" />
          <span className="font-serif italic text-xl font-bold hidden sm:block">Mini Instagram</span>
        </Link>

        <div className="hidden md:flex items-center searchbar">
          <Search className="w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search"
            className="ml-2 search-input"
          />
        </div>

        <div className="flex items-center gap-5">
          <Link href="/" className="hover:scale-110 transition-transform">
            <Home className="w-6 h-6" />
          </Link>
          <button onClick={onCreatePost} className="hover:scale-110 transition-transform cursor-pointer">
            <PlusSquare className="w-6 h-6" />
          </button>
          <Heart className="w-6 h-6 cursor-pointer hover:scale-110 transition-transform" />
          <div className="w-6 h-6 rounded-full bg-zinc-200 overflow-hidden cursor-pointer border border-zinc-300">
            <User className="w-full h-full p-1 text-zinc-500" />
          </div>
        </div>
      </div>
    </nav>
  );
}

