import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Trophy, Target, Share2 } from 'lucide-react';
import DailyCheckIn from '@/components/dashboard/DailyCheckIn';
import SpiritualROI from '@/components/dashboard/SpiritualROI';
import ReferralLink from '@/components/dashboard/ReferralLink';
import MySquad from '@/components/dashboard/MySquad';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const currentUser = await base44.auth.me();
        setUser(currentUser);
      } catch (error) {
        console.error('Error fetching user:', error);
      }
    };
    fetchUser();
  }, []);

  const { data: reports = [] } = useQuery({
    queryKey: ['daily-reports', user?.email],
    queryFn: () => base44.entities.DailyReport.filter({ created_by: user?.email }, '-created_date', 100),
    enabled: !!user,
  });

  const { data: allUsers = [] } = useQuery({
    queryKey: ['all-users'],
    queryFn: () => base44.entities.User.list('created_date', 100),
    enabled: !!user,
  });

  const { data: allReports = [] } = useQuery({
    queryKey: ['all-reports'],
    queryFn: () => base44.entities.DailyReport.list('-created_date', 500),
    enabled: !!user,
  });

  const today = new Date().toISOString().split('T')[0];
  const todayReport = reports.find(r => r.date === today);

  // Calculate total hours including squad
  const squadMembers = allUsers.filter(u => u.referred_by === user?.email);
  const squadEmails = squadMembers.map(m => m.email);
  
  const myHours = reports
    .filter(r => r.status === 'won')
    .reduce((sum, r) => sum + (r.hours_studied || 0), 0);

  const squadHours = allReports
    .filter(r => squadEmails.includes(r.created_by) && r.status === 'won')
    .reduce((sum, r) => sum + (r.hours_studied || 0), 0);

  const totalHours = myHours + squadHours;

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-gray-600">טוען...</div>
      </div>
    );
  }

  const rankNames = {
    warrior: 'לוחם',
    squad_leader: 'מפקד חוליה',
    centurion: 'שר מאה',
    champion: 'אלוף בני עליה'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100" dir="rtl">
      <div className="container mx-auto px-6 py-8 max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-black text-gray-900 mb-2">
            בוקר טוב, {user.full_name?.split(' ')[0] || 'לוחם'}
          </h1>
          <div className="flex items-center justify-center gap-2 text-[#007AFF]">
            <Trophy className="w-5 h-5" />
            <span className="text-lg font-bold">{rankNames[user.rank] || 'לוחם'}</span>
          </div>
        </motion.div>

        {/* Daily Check-in */}
        <DailyCheckIn 
          user={user} 
          todayReport={todayReport}
          onReportSubmitted={() => queryClient.invalidateQueries({ queryKey: ['daily-reports'] })}
        />

        {/* Spiritual ROI */}
        <SpiritualROI totalHours={totalHours} myHours={myHours} squadHours={squadHours} />

        {/* My Squad */}
        <MySquad user={user} />

        {/* Referral Link */}
        <ReferralLink user={user} />
      </div>
    </div>
  );
}