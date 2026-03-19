"use client";

import React, { useState } from 'react';
import { Navbar } from '@app/components/Navbar';
import { Feed } from '@app/components/Feed';
import { CreatePostModal } from '@app/components/CreatePostModal';
import { AnimatePresence } from 'motion/react';

export default function Home() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleCreateSuccess = () => {
    window.location.reload();
  };

  return (
    <div className="min-h-screen">
      <Navbar onCreatePost={() => setIsCreateModalOpen(true)} />
      
      <main className="pt-20 pb-10 px-4">
        <div className="max-w-5xl mx-auto">
          <Feed onCreatePost={() => setIsCreateModalOpen(true)} />
        </div>
      </main>

      <AnimatePresence>
        {isCreateModalOpen && (
          <CreatePostModal 
            isOpen={isCreateModalOpen} 
            onClose={() => setIsCreateModalOpen(false)} 
            onSuccess={handleCreateSuccess}
          />
        )}
      </AnimatePresence>

      {/* Footer for mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-12 bg-white border-t border-zinc-200 flex items-center justify-around px-4 z-50">
        <button onClick={() => window.location.href = '/'} className="p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
        </button>
        <button onClick={() => setIsCreateModalOpen(true)} className="p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
        </button>
        <div className="w-6 h-6 rounded-full bg-zinc-200 border border-zinc-300"></div>
      </div>
    </div>
  );
}
