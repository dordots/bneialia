import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-gray-50" dir="rtl">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center">

            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
              למה הלימוד שלך
              <span className="block text-[#007AFF]">לא מחזיק מעמד?</span>
            </h2>

            <div className="space-y-6 text-lg md:text-xl text-gray-600 leading-relaxed">
              <p>
                בוא נודה על האמת. הבטחת לעצמך שתלמד בערב? הילדים צורחים, האישה צריכה עזרה, הבוס שלח מייל דחוף, ואתה גמור מעייפות.
              </p>
              <p>
                <span className="text-[#007AFF] font-bold">כשהבוקר עולה והטלפונים מתחילים לצלצל – היום שלך כבר אבוד רוחנית.</span>
              </p>
              <p>
                אתה מרגיש את זה בפנים: הפער בין ה"תותח" שאתה בעסקים, לבין ה"בינוני" שאתה מרגיש מול הגמרא.
              </p>
            </div>

            <div className="mt-10 p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
              <p className="text-xl md:text-2xl text-gray-900 font-medium">
                מי שרוצה לנצח במשחק הזה
                <span className="text-[#007AFF] font-black"> חייב להקדים את העולם.</span>
              </p>
              <p className="mt-4 text-lg text-gray-600">
                ב-04:30 אין טלפונים. אין רעש.
                <br />
                יש רק אותך, החברותא שלך, והבורא.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}