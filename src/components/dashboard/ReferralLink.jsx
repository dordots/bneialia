import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Share2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';

export default function ReferralLink({ user }) {
  const [copied, setCopied] = useState(false);
  const [referralCode, setReferralCode] = useState(user.referral_code);

  useEffect(() => {
    const generateCode = async () => {
      if (!user.referral_code) {
        const code = Math.random().toString(36).substring(2, 8).toUpperCase();
        await base44.auth.updateMe({ referral_code: code });
        setReferralCode(code);
      }
    };
    generateCode();
  }, [user.referral_code]);

  const referralUrl = `${window.location.origin}?ref=${referralCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(referralUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'בני עליה',
        text: 'בוא תצטרף אליי לבני עליה - קמים ב-04:30 ולומדים תורה. בוא תהיה חלק מהחוליה שלי.',
        url: referralUrl
      });
    } else {
      handleCopy();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.2 }}
      className="bg-white rounded-3xl shadow-xl p-8"
    >
      <div className="text-center mb-6">
        <Share2 className="w-10 h-10 text-[#007AFF] mx-auto mb-4" />
        <h3 className="text-2xl font-black text-gray-900 mb-2">
          הלינק האישי שלך
        </h3>
        <p className="text-gray-600">
          שתף את הלינק הזה עם חברים והפוך למפקד חוליה
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-200">
        <code className="text-sm text-gray-700 break-all block text-center">
          {referralUrl}
        </code>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={handleCopy}
          variant="outline"
          className="flex-1"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 ml-2" />
              הועתק!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 ml-2" />
              העתק קישור
            </>
          )}
        </Button>
        <Button
          onClick={handleShare}
          className="flex-1 bg-[#007AFF] hover:bg-[#0051D5]"
        >
          <Share2 className="w-4 h-4 ml-2" />
          שתף
        </Button>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
        <p className="text-sm text-gray-700 text-center">
          💡 כל אדם שיצטרף דרך הלינק שלך יהיה חלק מהחוליה שלך
        </p>
      </div>
    </motion.div>
  );
}