import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Video, LogIn, User } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import HeroSection from '@/components/landing/HeroSection';
import ProblemSection from '@/components/landing/ProblemSection';
import SolutionSection from '@/components/landing/SolutionSection';
import ModelSection from '@/components/landing/ModelSection';
import CommunitySection from '@/components/landing/CommunitySection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import CTASection from '@/components/landing/CTASection';
import Footer from '@/components/landing/Footer';

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (error) {
        setUser(null);
      }
    };
    fetchUser();
  }, []);

  const scrollToCTA = () => {
    const ctaSection = document.getElementById('cta-section');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSupporterClick = () => {
    navigate(createPageUrl('Join'));
  };

  const handleTeacherClick = () => {
    navigate(createPageUrl('TeacherApplication'));
  };

  const handleLogin = () => {
    base44.auth.redirectToLogin(window.location.href);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Top Bar with Login */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-6 py-3 flex items-center justify-between" dir="rtl">
          <div className="flex items-center gap-3">
            <img
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
              alt="בני עליה"
              className="w-10 h-10 object-contain"
            />
            <span className="text-lg font-black text-gray-900">בני עליה</span>
          </div>
          {user ? (
            <Button
              onClick={() => navigate(createPageUrl('Dashboard'))}
              className="bg-[#007AFF] hover:bg-[#0051D5] text-white"
            >
              <User className="w-4 h-4 ml-2" />
              הדשבורד שלי
            </Button>
          ) : (
            <Button
              onClick={handleLogin}
              className="bg-[#007AFF] hover:bg-[#0051D5] text-white"
            >
              <LogIn className="w-4 h-4 ml-2" />
              התחבר
            </Button>
          )}
        </div>
      </div>

      {/* Floating Video Button */}
      <div className="fixed bottom-6 right-24 z-50">
        <Button
          onClick={() => navigate(createPageUrl('Videos'))}
          className="bg-[#007AFF] hover:bg-[#0051D5] text-white rounded-full w-14 h-14 shadow-2xl shadow-[#007AFF]/30"
        >
          <Video className="w-6 h-6" />
        </Button>
      </div>
      
      <HeroSection onCTAClick={scrollToCTA} />
      <ProblemSection />
      <SolutionSection />
      <ModelSection 
        onSupporterClick={handleSupporterClick} 
        onTeacherClick={handleTeacherClick} 
      />
      <CommunitySection />
      <TestimonialsSection />
      <div id="cta-section">
        <CTASection 
          onMainCTAClick={handleSupporterClick} 
          onTeacherClick={handleTeacherClick} 
        />
      </div>
      <Footer />
    </div>
  );
}