import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import VideoFeed from '@/components/videos/VideoFeed';
import VideoUpload from '@/components/videos/VideoUpload';

export default function Videos() {
  const [showUpload, setShowUpload] = useState(false);

  return (
    <div className="min-h-screen bg-black" dir="rtl">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
                alt="בני עליה"
                className="w-12 h-12 object-contain"
              />
              <h1 className="text-xl font-black text-white">הפיד שלנו</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button
                onClick={() => setShowUpload(true)}
                className="bg-[#007AFF] hover:bg-[#0051D5] text-white md:px-4 px-2"
              >
                <Plus className="w-5 h-5 md:ml-2" />
                <span className="hidden md:inline">העלה סרטון</span>
              </Button>
              <Link to={createPageUrl('Home')}>
                <Button variant="ghost" className="text-white hover:text-white/80">
                  <ArrowRight className="w-5 h-5 ml-2" />
                  חזרה
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Video Feed */}
      <div className="pt-20">
        <VideoFeed />
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <VideoUpload onClose={() => setShowUpload(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}