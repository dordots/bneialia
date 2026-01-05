import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Share2, Download, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import html2canvas from 'html2canvas';

export default function ShareCard({ user, hours, onClose }) {
  const cardRef = useRef(null);

  const handleShare = async () => {
    try {
      const element = cardRef.current;
      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 2,
      });

      // Download image
      const link = document.createElement('a');
      link.href = canvas.toDataURL();
      link.download = 'bney-aliya-win.png';
      link.click();
      
      // Copy link to clipboard
      const url = `${window.location.origin}`;
      await navigator.clipboard.writeText(url);
      
      alert('התמונה הורדה והלינק הועתק! 🔥\nעכשיו אפשר להעלות את התמונה לאינסטגרם/פייסבוק עם הלינק');
    } catch (error) {
      console.error('Error sharing:', error);
      alert('שגיאה בשיתוף');
    }
  };

  const handleDownload = async () => {
    try {
      const element = cardRef.current;
      const canvas = await html2canvas(element, {
        backgroundColor: null,
        scale: 2,
      });

      const link = document.createElement('a');
      link.href = canvas.toDataURL();
      link.download = 'bney-aliya-win.png';
      link.click();
    } catch (error) {
      console.error('Error downloading:', error);
      alert('שגיאה בהורדה');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full"
        dir="rtl"
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-black text-gray-900">שתף את הניצחון</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* The card to capture */}
        <div
          ref={cardRef}
          className="bg-gradient-to-br from-[#007AFF] to-[#0051D5] rounded-2xl p-8 mb-6 text-white text-center relative overflow-hidden"
        >
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-20 translate-y-20" />
          </div>

          <div className="relative z-10">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
              alt="בני עליה"
              className="w-20 h-20 object-contain mx-auto mb-4 bg-white rounded-full p-2"
            />
            <h2 className="text-3xl font-black mb-2">ניצחתי את הבוקר! 🔥</h2>
            <p className="text-xl opacity-90 mb-4">
              קמתי ב-04:30 ולמדתי תורה
            </p>
            <div className="bg-white/20 rounded-xl px-6 py-3 inline-block mb-4">
              <p className="text-4xl font-black">{hours}</p>
              <p className="text-sm opacity-80">שעות תורה</p>
            </div>
            <p className="text-sm opacity-70">בני עליה - נותנים את הראשית</p>
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={handleDownload}
            variant="outline"
            className="flex-1"
          >
            <Download className="w-4 h-4 ml-2" />
            הורד תמונה
          </Button>
          <Button
            onClick={handleShare}
            className="flex-1 bg-[#007AFF] hover:bg-[#0051D5]"
          >
            <Share2 className="w-4 h-4 ml-2" />
            שתף
          </Button>
        </div>

        <p className="text-xs text-gray-500 text-center mt-4">
          שתף את הניצחון שלך ברשתות החברתיות והשראה אחרים!
        </p>
      </motion.div>
    </motion.div>
  );
}