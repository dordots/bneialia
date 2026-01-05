import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { base44 } from '@/api/base44Client';

export default function TeacherApplication() {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    location: '',
    learning_background: '',
    teaching_experience: '',
    availability: '',
    motivation: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Store application
      await base44.integrations.Core.SendEmail({
        to: 'applications@bnei-aliyah.com',
        subject: `בקשת מועמדות מלמד - ${formData.full_name}`,
        body: `
מועמדות חדשה למלמד:

שם מלא: ${formData.full_name}
אימייל: ${formData.email}
טלפון: ${formData.phone}
מיקום: ${formData.location}

רקע לימודי:
${formData.learning_background}

ניסיון בהוראה:
${formData.teaching_experience}

זמינות:
${formData.availability}

מוטיבציה:
${formData.motivation}
        `,
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting application:', error);
      alert('אירעה שגיאה בשליחת הטופס. נסה שוב.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6" dir="rtl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full text-center"
        >
          <div className="bg-white rounded-3xl p-10 shadow-xl border border-gray-200">
            <div className="w-20 h-20 bg-[#007AFF]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-[#007AFF]" />
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-4">הבקשה התקבלה!</h2>
            <p className="text-lg text-gray-600 mb-8">
              תודה רבה על המועמדות שלך. נבדוק את הפרטים ונחזור אליך בהקדם.
            </p>
            <Link to={createPageUrl('Home')}>
              <Button className="bg-[#007AFF] hover:bg-[#0051D5] text-white">
                חזרה לדף הבית
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
                alt="בני עליה"
                className="w-14 h-14 object-contain"
              />
              <div>
                <h1 className="text-2xl font-black text-gray-900">טופס מועמדות למלמדים</h1>
                <p className="text-gray-600 text-sm">בני עליה</p>
              </div>
            </div>
            <Link to={createPageUrl('Home')}>
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                <ArrowRight className="w-5 h-5 ml-2" />
                חזרה
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="container mx-auto px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
        >
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200">
            <div className="mb-8">
              <h2 className="text-3xl font-black text-gray-900 mb-4">
                רוצה להיות מלמד בבני עליה?
              </h2>
              <p className="text-lg text-gray-600">
                אנחנו מחפשים אברכים רציניים שמוכנים להשכים ולהוביל אנשי מעשה בלימוד תורה.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Info */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">שם מלא *</label>
                <Input
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  placeholder="שם פרטי ומשפחה"
                  className="text-lg"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">אימייל *</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your@email.com"
                    className="text-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-900 mb-2">טלפון *</label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="050-1234567"
                    className="text-lg"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">מיקום (איפה אתה גר?) *</label>
                <Input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  placeholder="למשל: ירושלים, תל אביב, בני ברק..."
                  className="text-lg"
                />
                <p className="text-sm text-gray-500 mt-2">המפגשים הם פיזיים, נצטרך לדעת איפה אתה נמצא</p>
              </div>

              {/* Background */}
              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">רקע לימודי *</label>
                <Textarea
                  name="learning_background"
                  value={formData.learning_background}
                  onChange={handleChange}
                  required
                  placeholder="ספר קצת על הרקע הלימודי שלך - באיזו ישיבה למדת, מה למדת, כמה שנים..."
                  className="h-28 text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">ניסיון בהוראה</label>
                <Textarea
                  name="teaching_experience"
                  value={formData.teaching_experience}
                  onChange={handleChange}
                  placeholder="האם יש לך ניסיון בהוראה? מה לימדת ולמי?"
                  className="h-28 text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">זמינות *</label>
                <Textarea
                  name="availability"
                  value={formData.availability}
                  onChange={handleChange}
                  required
                  placeholder="האם אתה יכול להגיע ל-04:30 בבוקר? באילו ימים אתה זמין?"
                  className="h-20 text-lg"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">למה אתה רוצה להיות מלמד בבני עליה? *</label>
                <Textarea
                  name="motivation"
                  value={formData.motivation}
                  onChange={handleChange}
                  required
                  placeholder="ספר לנו מה מניע אותך..."
                  className="h-32 text-lg"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#007AFF] hover:bg-[#0051D5] text-white text-xl font-bold py-6 rounded-2xl"
              >
                {isSubmitting ? 'שולח...' : 'שלח מועמדות'}
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
}