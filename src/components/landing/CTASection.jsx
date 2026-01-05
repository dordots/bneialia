import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const checklist = [
  'לשלם דמי רצינות שיהפכו אותך למחויב.',
  'לתמוך ישירות במשפחה של תלמיד חכם.',
  'להתחיל את היום בשיא העוצמה.',
];

export default function CTASection({ onMainCTAClick, onTeacherClick }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-gradient-to-br from-[#0B1120] via-[#0F1624] to-[#0B1120]" dir="rtl">
      {/* Dramatic lighting effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#007AFF]/10 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Title */}
          <h2 className="text-4xl md:text-6xl font-black text-white mb-8">
            אז איזה מין אדם <span className="text-[#007AFF]">אתה?</span>
          </h2>

          {/* Filter text */}
          <div className="text-xl text-white/70 mb-10 space-y-2">
            <p>אם אתה מחפש "חוויה רוחנית נחמדה" – <span className="text-white">זה לא בשבילך.</span></p>
            <p>אם אתה מחפש תירוצים – <span className="text-white">תחסוך את הכסף.</span></p>
          </div>

          {/* Divider */}
          <div className="w-24 h-px bg-[#007AFF]/50 mx-auto mb-10" />

          {/* If you want */}
          <p className="text-xl text-white/80 mb-8">אבל אם אתה רוצה:</p>

          {/* Checklist */}
          <div className="space-y-4 mb-12">
            {checklist.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-4 justify-center"
              >
                <div className="w-6 h-6 bg-[#007AFF] rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-4 h-4 text-white" />
                </div>
                <p className="text-lg md:text-xl text-white text-right">{item}</p>
              </motion.div>
            ))}
          </div>

          {/* Main CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="space-y-4"
          >
            <Button
              onClick={onMainCTAClick}
              className="group relative bg-[#007AFF] hover:bg-[#0051D5] text-white text-xl md:text-2xl font-bold px-12 py-8 rounded-2xl shadow-2xl shadow-[#007AFF]/30 transition-all duration-300 hover:scale-105"
            >
              <span>אני מצטרף ל"בני עליה"</span>
              <ChevronLeft className="inline-block mr-3 w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </Button>
            <p className="text-white/50 text-sm">
              (תשלום חודשי של 1,000 ₪ - מתחדש אוטומטית כל עוד אתה רציני)
            </p>
          </motion.div>

          {/* Secondary CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-8"
          >
            <button
              onClick={onTeacherClick}
              className="text-white/60 hover:text-white border-b border-white/30 hover:border-white pb-1 transition-all duration-300"
            >
              אני אברך רציני - רוצה להגיש מועמדות כמלמד
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}