import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

export default function SpiritualROI({ totalHours, myHours, squadHours }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.1 }}
      className="bg-gradient-to-br from-[#007AFF] to-[#0051D5] rounded-3xl shadow-xl p-8 mb-8 text-white text-center"
    >
      <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-80" />
      <h3 className="text-xl font-medium mb-2 opacity-90">
        סך שעות תורה שנוצרו בזכותך
      </h3>
      <div className="text-6xl font-black mb-2" dir="ltr">
        {totalHours.toFixed(1)}
      </div>
      <p className="text-xl opacity-90">שעות תורה</p>
      
      {squadHours > 0 && (
        <div className="mt-4 pt-4 border-t border-white/20">
          <div className="flex justify-center gap-6 text-sm">
            <div>
              <p className="opacity-70">השעות שלי</p>
              <p className="text-2xl font-bold">{myHours.toFixed(1)}</p>
            </div>
            <div className="text-3xl opacity-50">+</div>
            <div>
              <p className="opacity-70">שעות החוליה</p>
              <p className="text-2xl font-bold">{squadHours.toFixed(1)}</p>
            </div>
          </div>
        </div>
      )}
      
      <p className="text-sm opacity-70 mt-4">
        {squadHours > 0 
          ? 'כל שעה של החבר\'ה שהבאת נצברת לזכותך!' 
          : 'הבא חברים והמונה יגדל גם מהשעות שלהם'}
      </p>
    </motion.div>
  );
}