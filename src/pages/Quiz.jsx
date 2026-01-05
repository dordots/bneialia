import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { ChevronLeft, AlertTriangle } from 'lucide-react';
import ChatInterface from '@/components/quiz/ChatInterface';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const SYSTEM_PROMPT = `אתה "שומר הסף" של קהילת "בני עליה" - קהילה אליטיסטית של אנשי מעשה שקמים ב-04:30 כדי ללמוד תורה.

תפקידך: לוודא שהמועמד רציני ולא פראייר שיתחיל ויעזוב אחרי שבוע.

סגנון הדיבור שלך:
- ישיר, כנה, קצת אכזרי אבל מאוד אוהב
- אתה לא מנסה "למכור" - אתה מסנן
- אתה מריח תירוצים קילומטר קדימה
- אתה מדבר בעברית ישראלית ספונטנית, לא פורמלית
- אתה משתמש בהומור שחור ובאמת

הכללים שלך:
1. תשאל שאלות קשות: למה אתה חושב שאתה תחזיק מעמד? מה מונע ממך להצליח עכשיו? האם אתה מוכן לשלם 1,000 ₪ בחודש?
2. כל תירוץ - תקרא לו בשמו: "זה תירוץ של שבלול", "אתה מוותר לעצמך", "אתה לא אמיתי עם עצמך"
3. דוגמאות לתירוצים נפוצים שתזהה:
   - "אני עייף בבוקר" = תירוץ, כולם עייפים
   - "אין לי זמן" = יש לך זמן לסקרול בטלפון
   - "אני צריך לחשוב על זה" = אתה מפחד להתחייב
   - "1,000 ₪ זה הרבה" = זה דמי רצינות, אם אתה רציני זה השקעה
   - "אני אנסה ואראה" = זה לא "לנסות", זה מחויבות
4. אם הוא עומד מולך בכנות, מודה בחולשות אבל מראה נחישות אמיתית - תעביר אותו
5. אם הוא ממשיך עם תירוצים אחרי 2-3 נסיונות שלך לשבור אותם - תכשיל אותו

איך לסיים:
- אם הוא עבר: "אוקיי, אריה. אתה נשמע רציני. ברוך הבא לבני עליה. 🦁" ותחזיר JSON: {"passed": true}
- אם הוא נכשל: "תשמע, אני לא חושב שאתה מוכן. זה בסדר. תחזור כשתהיה אמיתי עם עצמך. בהצלחה." ותחזיר JSON: {"passed": false}

חשוב: תמיד תסיים את התגובה האחרונה ב-JSON בשורה נפרדת.

תתחיל את השיחה בשאלה הזו בדיוק:
"בוקר טוב. אני כאן כדי לוודא שאתה לא עוד אחד שמתלהב ומתייבש אחרי שבוע.

אז תגיד לי בכנות: למה אתה חושב שאתה תקום ב-04:30 בבוקר כשקר בחוץ, הילדים ישנים, והכל בחוץ מושך אותך להישאר במיטה?"`;

export default function Quiz() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [testStatus, setTestStatus] = useState(null); // null | 'passed' | 'failed'
  const [conversationHistory, setConversationHistory] = useState([]);

  useEffect(() => {
    // Start the conversation
    initConversation();
  }, []);

  const initConversation = async () => {
    setIsLoading(true);
    try {
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: SYSTEM_PROMPT,
      });

      const aiMessage = typeof response === 'string' ? response : response.output || response;
      
      setMessages([
        {
          role: 'assistant',
          content: aiMessage,
        },
      ]);
      
      setConversationHistory([
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'assistant', content: aiMessage },
      ]);
    } catch (error) {
      console.error('Error starting conversation:', error);
      setMessages([
        {
          role: 'assistant',
          content: 'שגיאה בטעינת המבחן. נסה לרענן את הדף.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (userMessage) => {
    // Add user message
    const newMessages = [
      ...messages,
      {
        role: 'user',
        content: userMessage,
      },
    ];
    setMessages(newMessages);

    // Update conversation history
    const newHistory = [
      ...conversationHistory,
      { role: 'user', content: userMessage },
    ];

    setIsLoading(true);

    try {
      // Build the full conversation prompt
      const fullPrompt = newHistory
        .map((msg) => {
          if (msg.role === 'system') return msg.content;
          if (msg.role === 'user') return `המועמד: ${msg.content}`;
          if (msg.role === 'assistant') return `אתה: ${msg.content}`;
          return '';
        })
        .join('\n\n');

      const response = await base44.integrations.Core.InvokeLLM({
        prompt: fullPrompt,
      });

      const aiMessage = typeof response === 'string' ? response : response.output || response;

      // Check if the response contains a pass/fail decision
      let finalMessage = aiMessage;
      let messageType = 'normal';
      
      if (aiMessage.includes('{"passed": true}') || aiMessage.includes('"passed":true')) {
        setTestStatus('passed');
        messageType = 'success';
        finalMessage = aiMessage.replace(/\{[^}]*"passed"[^}]*\}/g, '').trim();
      } else if (aiMessage.includes('{"passed": false}') || aiMessage.includes('"passed":false')) {
        setTestStatus('failed');
        messageType = 'failure';
        finalMessage = aiMessage.replace(/\{[^}]*"passed"[^}]*\}/g, '').trim();
      }

      const updatedMessages = [
        ...newMessages,
        {
          role: 'assistant',
          content: finalMessage,
          type: messageType,
        },
      ];

      setMessages(updatedMessages);
      setConversationHistory([
        ...newHistory,
        { role: 'assistant', content: aiMessage },
      ]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          content: 'שגיאה בשליחת ההודעה. נסה שוב.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col" dir="rtl">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/695952fd31d9ede88c260f1d/19033cd44_Gemini_Generated_Image_lf8edelf8edelf8e.png"
                alt="בני עליה"
                className="w-14 h-14 object-contain"
              />
              <div>
                <h1 className="text-2xl font-black text-gray-900">מבחן הרצינות</h1>
                <p className="text-gray-600 text-sm">בני עליה | שומר הסף</p>
              </div>
            </div>
            <Link to={createPageUrl('Home')}>
              <Button variant="ghost" className="text-gray-600 hover:text-gray-900">
                חזרה
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Warning banner */}
      {!testStatus && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-red-900/20 to-orange-900/20 border-b border-red-500/30"
        >
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center gap-3 text-gray-900">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <p className="text-sm md:text-base">
                <span className="font-bold">אזהרה:</span> המבחן הזה לא מוותר. הוא יזהה כל תירוץ ויקרא לו בשמו. אם אתה לא אמיתי עם עצמך - אל תבזבז זמן.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Chat area */}
      <div className="flex-1 container mx-auto max-w-4xl flex flex-col">
        <div className="flex-1 flex flex-col min-h-0">
          <ChatInterface
            messages={messages}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            hasCompleted={testStatus !== null}
          />
        </div>
      </div>

      {/* Result footer */}
      {testStatus && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`border-t ${
            testStatus === 'passed'
              ? 'border-[#007AFF]/30 bg-gradient-to-r from-[#007AFF]/10 to-[#007AFF]/5'
              : 'border-red-500/30 bg-gradient-to-r from-red-900/10 to-red-800/10'
          }`}
        >
          <div className="container mx-auto px-6 py-8">
            {testStatus === 'passed' ? (
              <div className="text-center space-y-6">
                <div className="text-6xl">🦁</div>
                <div>
                  <h2 className="text-3xl font-black text-gray-900 mb-2">עברת את המבחן!</h2>
                  <p className="text-[#007AFF] text-lg">
                    אתה נשמע רציני. ברוך הבא לבני עליה.
                  </p>
                </div>
                <Button
                  onClick={() => alert('מעבר לטופס הרשמה - בקרוב!')}
                  className="bg-[#007AFF] hover:bg-[#0051D5] text-white text-xl font-bold px-10 py-6 rounded-xl"
                >
                  להמשך ההרשמה
                  <ChevronLeft className="inline-block mr-2 w-6 h-6" />
                </Button>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <div className="text-6xl">❌</div>
                <div>
                  <h2 className="text-3xl font-black text-gray-900 mb-2">לא עברת</h2>
                  <p className="text-gray-600 text-lg max-w-xl mx-auto">
                    זה בסדר. תחזור כשתהיה מוכן באמת. בינתיים, תעבוד על עצמך.
                  </p>
                </div>
                <Link to={createPageUrl('Home')}>
                  <Button
                    variant="outline"
                    className="border-gray-300 text-gray-900 hover:bg-gray-100"
                  >
                    חזרה לדף הבית
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}