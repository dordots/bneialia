import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Upload, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { base44 } from '@/api/base44Client';
import { useQueryClient } from '@tanstack/react-query';

export default function VideoUpload({ onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [videoFile, setVideoFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const queryClient = useQueryClient();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setVideoFile(file);
    } else {
      alert('אנא בחר קובץ וידאו');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!videoFile) {
      alert('אנא בחר סרטון');
      return;
    }

    setIsUploading(true);

    try {
      // Upload video
      const { file_url } = await base44.integrations.Core.UploadFile({
        file: videoFile,
      });

      // Create video post
      await base44.entities.VideoPost.create({
        title: formData.title,
        description: formData.description,
        video_url: file_url,
        likes: 0,
        shares: 0,
        views: 0,
      });

      queryClient.invalidateQueries({ queryKey: ['videos'] });
      onClose();
    } catch (error) {
      console.error('Error uploading video:', error);
      alert('שגיאה בהעלאת הסרטון');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
      dir="rtl"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl p-8 max-w-lg w-full"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-black text-gray-900">העלאת סרטון</h2>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">כותרת *</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="תן שם לסרטון"
              className="text-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">תיאור</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="ספר משהו על הסרטון..."
              className="h-24"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-900 mb-2">קובץ וידאו *</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#007AFF] transition-colors">
              <input
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
                id="video-upload"
              />
              <label htmlFor="video-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-600">
                  {videoFile ? videoFile.name : 'לחץ לבחירת סרטון'}
                </p>
                <p className="text-sm text-gray-400 mt-1">MP4, MOV, AVI</p>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={isUploading}
            >
              ביטול
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-[#007AFF] hover:bg-[#0051D5] text-white"
              disabled={isUploading}
            >
              {isUploading ? (
                <>
                  <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                  מעלה...
                </>
              ) : (
                'העלה'
              )}
            </Button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}