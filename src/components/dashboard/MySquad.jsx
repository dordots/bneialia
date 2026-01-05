import React from 'react';
import { motion } from 'framer-motion';
import { Users, Circle, CheckCircle2, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function MySquad({ user }) {
  const { data: squadMembers = [] } = useQuery({
    queryKey: ['squad-members', user?.email],
    queryFn: async () => {
      const users = await base44.entities.User.list('created_date', 100);
      return users.filter(u => u.referred_by === user.email);
    },
    enabled: !!user,
  });

  const { data: allReports = [] } = useQuery({
    queryKey: ['all-reports'],
    queryFn: () => base44.entities.DailyReport.list('-created_date', 500),
  });

  const today = new Date().toISOString().split('T')[0];

  const getMemberStatus = (memberEmail) => {
    const todayReport = allReports.find(
      r => r.created_by === memberEmail && r.date === today
    );
    return todayReport?.status === 'won' ? 'won' : 'pending';
  };

  const handleWhatsAppMessage = (memberName) => {
    const message = encodeURIComponent(`${memberName}, אנחנו מחכים לך. קום, תן בראש! 🔥`);
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  if (squadMembers.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-white rounded-3xl shadow-xl p-8 text-center"
      >
        <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-2xl font-black text-gray-900 mb-2">
          החוליה שלך
        </h3>
        <p className="text-gray-600 mb-4">
          עדיין אין לך חברי חוליה. שתף את הלינק שלך והפוך למפקד!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-3xl shadow-xl p-8 mb-8"
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Users className="w-8 h-8 text-[#007AFF]" />
          <div>
            <h3 className="text-2xl font-black text-gray-900">החוליה שלי</h3>
            <p className="text-sm text-gray-600">{squadMembers.length} לוחמים</p>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {squadMembers.map((member, index) => {
          const status = getMemberStatus(member.email);
          const isWon = status === 'won';
          
          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`p-4 rounded-2xl border-2 ${
                isWon 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-gray-50 border-gray-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {isWon ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                  <div>
                    <p className="font-bold text-gray-900">
                      {member.full_name || member.email.split('@')[0]}
                    </p>
                    <p className="text-sm text-gray-600">
                      {isWon ? (
                        <span className="text-green-600 font-medium">✅ דיווח היום</span>
                      ) : (
                        <span className="text-gray-500">טרם דיווח</span>
                      )}
                    </p>
                  </div>
                </div>
                {!isWon && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleWhatsAppMessage(member.full_name || 'אחי')}
                    className="text-[#25D366]"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {squadMembers.length >= 3 && (
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200 text-center">
          <p className="text-sm text-gray-700">
            🎖️ כבר יש לך {squadMembers.length} לוחמים! אתה בדרך להיות <span className="font-bold">מפקד חוליה</span>
          </p>
        </div>
      )}
    </motion.div>
  );
}