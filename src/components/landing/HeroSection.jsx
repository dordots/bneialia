import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection({ onCTAClick }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/4af27a6cf_Gemini_Generated_Image_qtwcpgqtwcpgqtwc.png')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      {/* Floating particles effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center" dir="rtl">
        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-8 drop-shadow-2xl"
        >
          עד מתי תשאר שבלול 🐌
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-xl md:text-2xl text-white font-semibold mb-6 max-w-3xl mx-auto drop-shadow-lg"
        >
          חלאס עם התירוצים. אם אתה רוצה לשמור על היהדות שלך בעולם המטורף הזה – יש רק שעה אחת שעובדת.
          <span className="block mt-2 text-3xl md:text-4xl font-black">04:30 בבוקר.</span>
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto mb-12 leading-relaxed drop-shadow-lg"
        >
          בלי "מועדון ה-5 בבוקר", בלי שייקים ירוקים ובלי סיסמאות ריקות.
          <br />
          רק תורה, תפילה בנץ, ואנשים שלא מוותרים לעצמם.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <Button
            onClick={onCTAClick}
            className="group relative bg-[#007AFF] hover:bg-[#0051D5] text-white text-xl md:text-2xl font-bold px-10 py-7 rounded-full shadow-2xl shadow-[#007AFF]/30 transition-all duration-300 hover:scale-105"
          >
            <span>אני בפנים. קחו אותי למבחן הרצינות</span>
            <ChevronLeft className="inline-block mr-2 w-6 h-6 group-hover:-translate-x-1 transition-transform" />
          </Button>
        </motion.div>

      </div>
    </section>
  );
}