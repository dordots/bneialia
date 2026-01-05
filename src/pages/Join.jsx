import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CheckCircle2, Users, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

export default function Join() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    chavruta: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedOption === 'payment') {
      alert('כאן יהיה תהליך תשלום והרשמה');
    } else {
      base44.auth.redirectToLogin(createPageUrl('Dashboard'));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-6" dir="rtl">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <img
            src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
            alt="בני עליה"
            className="w-20 h-20 object-contain mx-auto mb-4"
          />
          <h1 className="text-4xl font-black text-gray-900 mb-2">
            הצטרף לבני עליה
          </h1>
          <p className="text-gray-600">בחר את המסלול שלך</p>
        </motion.div>

        {!selectedOption ? (
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setSelectedOption('payment')}
              className="bg-white rounded-3xl shadow-xl p-8 cursor-pointer hover:shadow-2xl transition-all border-2 border-transparent hover:border-[#007AFF]"
            >
              <CreditCard className="w-12 h-12 text-[#007AFF] mb-4" />
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                אני רוצה להיות תומך
              </h3>
              <p className="text-gray-600 mb-4">
                משלם 1,000 ₪ לחודש שהולכים ישירות לאברך שילמד איתי
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>חברותא אישית עם אברך</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>גישה לקהילת "בני עליה"</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>מעקב אחרי ההתקדמות שלך</span>
                </li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => setSelectedOption('free')}
              className="bg-white rounded-3xl shadow-xl p-8 cursor-pointer hover:shadow-2xl transition-all border-2 border-transparent hover:border-[#007AFF]"
            >
              <Users className="w-12 h-12 text-[#007AFF] mb-4" />
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                יש לי כבר חברותא
              </h3>
              <p className="text-gray-600 mb-4">
                אני מתחייב ללמוד בעצמי או עם חברותא קבועה
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>גישה לקהילת "בני עליה"</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>מעקב אחרי ההתקדמות שלך</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span>אפשרות להפוך למפקד חוליה</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                  <span className="font-bold text-[#007AFF]">ללא תשלום</span>
                </li>
              </ul>
            </motion.div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <Button
              variant="ghost"
              onClick={() => setSelectedOption(null)}
              className="mb-6"
            >
              ← חזור
            </Button>

            <h2 className="text-3xl font-black text-gray-900 mb-6 text-center">
              {selectedOption === 'payment' ? 'פרטים לתשלום' : 'הצטרף עכשיו'}
            </h2>

            <div className="text-center py-8">
              <Button
                onClick={handleSubmit}
                className="bg-[#007AFF] hover:bg-[#0051D5] text-white text-xl font-bold py-6 px-12"
              >
                {selectedOption === 'payment' ? 'המשך לתשלום והרשמה' : 'התחבר והצטרף'}
              </Button>
              <p className="text-sm text-gray-600 mt-4">
                {selectedOption === 'free' 
                  ? 'לחץ כדי להתחבר ולהצטרף לקהילה'
                  : 'לחץ כדי להמשיך לתהליך התשלום וההרשמה'}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}