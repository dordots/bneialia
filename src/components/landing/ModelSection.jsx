import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, GraduationCap, Check } from 'lucide-react';

export default function ModelSection({ onSupporterClick, onTeacherClick }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-gray-50" dir="rtl">
      <div className="container mx-auto px-6">
        {/* Handshake image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-md mx-auto mb-16"
        >
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=600&q=80"
              alt="לחיצת יד"
              className="w-full rounded-3xl grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/20 to-transparent rounded-3xl" />
            <div className="absolute inset-0 bg-[#007AFF]/10 rounded-3xl" />
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4">
            שותפות של <span className="text-[#007AFF]">לוחמים.</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            כדי להחזיק מעמד, בנינו מערכת שמחברת בין אנשי מעשה לבין אריות תורה.
          </p>
        </motion.div>

        {/* Two tracks */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Track 1: Supporter */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#007AFF]/10 to-transparent rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500" />
            <div className="relative bg-white border border-[#007AFF]/30 rounded-3xl p-8 h-full shadow-lg">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[#007AFF] text-white px-4 py-2 rounded-full text-sm font-bold mb-6">
                <Briefcase className="w-4 h-4" />
                מסלול "איש המעשה"
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">התומך</h3>

              {/* Price */}
              <div className="mb-8">
                <span className="text-5xl font-black text-[#007AFF]">1,000</span>
                <span className="text-2xl text-[#007AFF]"> ₪</span>
                <span className="text-gray-500 mr-2">/ בחודש</span>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#007AFF]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-[#007AFF]" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">למה משלמים?</p>
                    <p className="text-gray-600 text-sm">דמי רצינות. מחקרים מוכיחים: מה שחינם – שווה כלום. כשאתה משלם, אתה מחויב.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#007AFF]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-[#007AFF]" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">לאן זה הולך?</p>
                    <p className="text-gray-600 text-sm">100% מהסכום עובר לאברך שלומד איתך. אתה מחזיק תורה בידיים שלך.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[#007AFF]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-[#007AFF]" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">היתרון</p>
                    <p className="text-gray-600 text-sm">יש לך חברותא אישית (אברך תותח) שמחכה לך, לא מוותר לך, אבל מבין אותך כשקשה.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onSupporterClick}
                className="w-full bg-[#007AFF] hover:bg-[#0051D5] text-white font-bold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
              >
                אני מצטרף כתומך
              </button>
            </div>
          </motion.div>

          {/* Track 2: Teacher */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative group"
          >
            <div className="relative bg-gray-100 border border-gray-300 rounded-3xl p-8 h-full hover:border-gray-400 hover:shadow-lg transition-all duration-300">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                <GraduationCap className="w-4 h-4" />
                מסלול "האברך"
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-6">המלמד</h3>

              {/* Requirement */}
              <div className="mb-8">
                <p className="text-xl text-gray-900">
                  <span className="text-[#007AFF] font-bold">הדרישה:</span> מחויבות ברזל
                </p>
                <p className="text-gray-600 mt-2">אין איחורים, אין הברזות.</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">התפקיד</p>
                    <p className="text-gray-600 text-sm">אתה המאמן האישי הרוחני. אתה צריך להיות חד, בקיא, ולדעת להרים את החברותא שלך.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="w-4 h-4 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-gray-900 font-medium">התמורה</p>
                    <p className="text-gray-600 text-sm">1,000 ₪ לחודש ישירות אליך, על כל חברותא קבוע.</p>
                  </div>
                </div>
              </div>

              <button
                onClick={onTeacherClick}
                className="w-full bg-transparent border-2 border-gray-400 hover:border-gray-600 text-gray-900 font-bold py-4 rounded-xl transition-all duration-300 hover:bg-gray-200"
              >
                הגשת מועמדות כמלמד
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}