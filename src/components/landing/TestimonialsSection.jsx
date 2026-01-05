import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'דניאל',
    role: 'יזם נדל"ן',
    quote: 'חשבתי שאני אמות מעייפות. אחרי שבועיים הבנתי שאני מגיע למשרד חד כמו סכין. ה-1,000 שקל האלה? ההשקעה הכי טובה שעשיתי בעסק שלי. יותר מכל יועץ.',
  },
  {
    name: 'יוני',
    role: 'סמנכ"ל שיווק',
    quote: 'האברך שלי הוא לא פראייר. ביום שהייתי שבור, הוא שלח לי הודעה שהרימה אותי. זה לא רק לימוד, זה כוח. זה להרגיש שוב בן ישיבה, אבל עם החליפה.',
  },
];

export default function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-gray-50" dir="rtl">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#007AFF]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#007AFF]/30 to-transparent" />

      <div className="container mx-auto px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-[#007AFF] text-lg mb-4 font-semibold">בלי פילטרים</p>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            מה אומרים האריות
          </h2>
        </motion.div>

        {/* Testimonials */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className="relative"
            >
              <div className="bg-white border border-gray-200 rounded-3xl p-8 h-full shadow-lg hover:shadow-xl transition-shadow">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-[#007AFF]/30 mb-6" />

                {/* Quote text */}
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-8">
                  "{testimonial.quote}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#007AFF]/10 rounded-full flex items-center justify-center">
                    <span className="text-xl font-bold text-[#007AFF]">
                      {testimonial.name[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}