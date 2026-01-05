import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Clock, BookOpen, Sun } from 'lucide-react';

const features = [
  {
    icon: Clock,
    title: 'השכמה: 04:30',
    description: 'כן, זה כואב בהתחלה. זה ממכר בהמשך.',
  },
  {
    icon: BookOpen,
    title: 'לימוד: שעה של אש',
    description: 'לימוד תורה של "בעלי בתים" שרוצים לתת בראש. גמרא, הלכה, מחשבה – מה שבונה אותך.',
  },
  {
    icon: Sun,
    title: 'תפילה: נץ החמה',
    description: 'חיבור ישיר לפני שהעולם מתעורר. ב-07:00 אתה כבר אחרי הניצחון הראשון של היום.',
  },
];

export default function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-white" dir="rtl">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#007AFF]/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Split image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="relative max-w-4xl mx-auto overflow-hidden rounded-3xl">
            <div className="grid grid-cols-2">
              <div className="relative h-64 md:h-80">
                <img
                  src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&q=80"
                  alt="לימוד תורה"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/20" />
              </div>
              <div className="relative h-64 md:h-80">
                <img
                  src="https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=600&q=80"
                  alt="טכנולוגיה"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gray-900/20" />
              </div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#007AFF] rounded-full flex items-center justify-center shadow-2xl">
                <span className="text-3xl md:text-4xl font-black text-white">+</span>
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
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">
            תורה. משמעת. קהילה.
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            אנחנו קהילה עולמית של אנשי מעשה. ביזנס-מן, הייטקיסטים, עצמאיים.
            <span className="block text-[#007AFF] font-bold mt-2">אנחנו לא מוותרים לעצמנו.</span>
          </p>
        </motion.div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1 }}
              className="group relative bg-gray-50 backdrop-blur-sm border border-gray-200 rounded-3xl p-8 hover:bg-white hover:border-[#007AFF]/30 hover:shadow-lg transition-all duration-500"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-[#007AFF] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative corner */}
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-[#007AFF]/20 rounded-tl-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}