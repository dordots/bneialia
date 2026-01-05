import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Watch, Users, Brain } from 'lucide-react';

const features = [
  {
    icon: Watch,
    title: 'ביו-האקינג יהודי',
    description: 'בבלוג שלנו תלמד איך לישון נכון, איך להשתמש בטכנולוגיה (Apple Watch, Oura Ring) כדי לקום רענן, ואיך הגוף משרת את הנשמה.',
  },
  {
    icon: Users,
    title: 'קיר הניצחונות',
    description: 'הקהילה שלנו חיה בוואטסאפ. בלי חפירות. רק שיתופים של עשייה. זה הכוח שמוציא אותך מהמיטה כשקר בחוץ.',
  },
  {
    icon: Brain,
    title: 'חיזוקים מהרב',
    description: 'דמות רוחנית שמלווה את הקהילה, נותנת את ה"וורט" המדויק שסוגר לך את היום.',
  },
];

export default function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-white" dir="rtl">
      <div className="container mx-auto px-6">
        {/* WhatsApp mockup */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-sm mx-auto mb-16"
        >
          <div className="bg-[#1A1A1A] rounded-3xl p-4 shadow-2xl border border-white/10">
            <div className="bg-[#075E54] rounded-t-2xl p-3 flex items-center gap-3">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
                alt="בני עליה"
                className="w-10 h-10 object-contain bg-white rounded-full p-1"
              />
              <div>
                <p className="text-white font-medium text-sm">בני עליה 🦁</p>
                <p className="text-white/60 text-xs">47 משתתפים</p>
              </div>
            </div>
            <div className="bg-[#0B141A] p-4 space-y-3 rounded-b-2xl">
              <div className="flex justify-end">
                <div className="bg-[#005C4B] rounded-2xl rounded-br-sm px-3 py-2 max-w-[80%]">
                  <p className="text-white text-sm">04:29 ⏰</p>
                  <p className="text-white/60 text-xs text-left mt-1">04:30</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#202C33] rounded-2xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                  <p className="text-[#007AFF] text-xs font-medium">דניאל</p>
                  <p className="text-white text-sm">בוקר טוב אריות 🔥</p>
                  <p className="text-white/60 text-xs text-left mt-1">04:31</p>
                </div>
              </div>
              <div className="flex justify-start">
                <div className="bg-[#202C33] rounded-2xl rounded-bl-sm px-3 py-2 max-w-[80%]">
                  <p className="text-[#007AFF] text-xs font-medium">יוני</p>
                  <p className="text-white text-sm">☕️ + 📖 = 💪</p>
                  <p className="text-white/60 text-xs text-left mt-1">04:32</p>
                </div>
              </div>
            </div>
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
            אתה לא לבד <span className="text-[#007AFF]">בחושך.</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            זה לא רק לימוד, זה אורח חיים (Lifestyle) של קדושה.
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              className="text-center p-6"
            >
              <div className="w-14 h-14 bg-[#007AFF]/10 border border-[#007AFF]/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-7 h-7 text-[#007AFF]" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}