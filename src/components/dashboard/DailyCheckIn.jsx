import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Clock, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { base44 } from '@/api/base44Client';
import confetti from 'canvas-confetti';
import ShareCard from './ShareCard';

export default function DailyCheckIn({ user, todayReport, onReportSubmitted }) {
  const [showForm, setShowForm] = useState(false);
  const [hours, setHours] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showShare, setShowShare] = useState(false);

  const handleReport = async (status) => {
    if (status === 'won' && !showForm) {
      setShowForm(true);
      return;
    }

    setSubmitting(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      await base44.entities.DailyReport.create({
        date: today,
        woke_up: status === 'won',
        studied: status === 'won',
        hours_studied: status === 'won' ? parseFloat(hours) || 1 : 0,
        status: status
      });

      if (status === 'won') {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }

      setShowForm(false);
      setHours('');
      onReportSubmitted();
    } catch (error) {
      console.error('Error submitting report:', error);
      alert('שגיאה בשמירת הדיווח');
    } finally {
      setSubmitting(false);
    }
  };

  if (todayReport) {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl shadow-xl p-8 mb-8 text-center"
        >
          {todayReport.status === 'won' ? (
            <div className="text-green-600">
              <CheckCircle2 className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-3xl font-black mb-2">כל הכבוד!</h2>
              <p className="text-gray-600 mb-4">דיווחת שניצחת את היום 🔥</p>
              <p className="text-sm text-gray-500 mb-4">
                למדת {todayReport.hours_studied || 1} שעות
              </p>
              <Button
                onClick={() => setShowShare(true)}
                className="bg-[#007AFF] hover:bg-[#0051D5] text-white"
              >
                <Share2 className="w-4 h-4 ml-2" />
                שתף את הניצחון שלי
              </Button>
            </div>
          ) : (
            <div className="text-red-600">
              <XCircle className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-3xl font-black mb-2">מחר זה יום חדש</h2>
              <p className="text-gray-600">דיווחת שנפלת היום. זה בסדר, מחר נחזור חזק יותר.</p>
            </div>
          )}
        </motion.div>

        <AnimatePresence>
          {showShare && (
            <ShareCard
              user={user}
              hours={todayReport.hours_studied || 1}
              onClose={() => setShowShare(false)}
            />
          )}
        </AnimatePresence>
      </>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-3xl shadow-xl p-8 mb-8"
    >
      <div className="text-center mb-6">
        <Clock className="w-12 h-12 text-[#007AFF] mx-auto mb-4" />
        <h2 className="text-3xl font-black text-gray-900 mb-2">
          הדיווח היומי
        </h2>
        <p className="text-gray-600">האם ניצחת את הבוקר?</p>
      </div>

      <AnimatePresence mode="wait">
        {!showForm ? (
          <motion.div
            key="buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex gap-4 justify-center"
          >
            <Button
              onClick={() => handleReport('won')}
              disabled={submitting}
              className="flex-1 max-w-xs bg-green-600 hover:bg-green-700 text-white text-xl font-bold py-8 rounded-2xl"
            >
              <CheckCircle2 className="w-6 h-6 ml-2" />
              ✅ ניצחתי
            </Button>
            <Button
              onClick={() => handleReport('failed')}
              disabled={submitting}
              className="flex-1 max-w-xs bg-red-600 hover:bg-red-700 text-white text-xl font-bold py-8 rounded-2xl"
            >
              <XCircle className="w-6 h-6 ml-2" />
              ❌ נפלתי
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md mx-auto"
          >
            <div className="mb-4">
              <label className="block text-gray-700 font-medium mb-2">
                כמה שעות למדת?
              </label>
              <Input
                type="number"
                step="0.5"
                min="0"
                max="12"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="1"
                className="text-center text-xl"
              />
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => {
                  setShowForm(false);
                  setHours('');
                }}
                variant="outline"
                className="flex-1"
              >
                ביטול
              </Button>
              <Button
                onClick={() => handleReport('won')}
                disabled={submitting}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              >
                {submitting ? 'שומר...' : 'שמור'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}