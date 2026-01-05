import React, { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Heart, Share2, MessageCircle, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';

function VideoCard({ video, isActive }) {
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (videoRef.current) {
      if (isActive && isPlaying) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isActive, isPlaying]);

  const updateVideoMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.VideoPost.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['videos'] });
    },
  });

  const handleLike = () => {
    if (!isLiked) {
      updateVideoMutation.mutate({
        id: video.id,
        data: { likes: (video.likes || 0) + 1 }
      });
    }
    setIsLiked(!isLiked);
  };

  const handleShare = async () => {
    updateVideoMutation.mutate({
      id: video.id,
      data: { shares: (video.shares || 0) + 1 }
    });
    
    alert('שותף! ✓');
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="h-screen w-full snap-start snap-always relative">
      {/* Video */}
      <video
        ref={videoRef}
        src={video.video_url}
        className="w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        onClick={handleVideoClick}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none" />

      {/* Content overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="flex items-end justify-between">
          {/* Video info */}
          <div className="flex-1 max-w-2xl">
            <h3 className="text-xl font-bold mb-2">{video.title}</h3>
            <p className="text-white/80 text-sm mb-2">{video.description}</p>
            <p className="text-white/60 text-xs">
              {video.created_by} • {new Date(video.created_date).toLocaleDateString('he-IL')}
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-4">
            <button
              onClick={handleLike}
              className="flex flex-col items-center gap-1"
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                isLiked ? 'bg-red-500' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <Heart
                  className={`w-6 h-6 ${isLiked ? 'fill-white' : ''}`}
                />
              </div>
              <span className="text-xs">{video.likes || 0}</span>
            </button>

            <button
              onClick={handleShare}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Share2 className="w-6 h-6" />
              </div>
              <span className="text-xs">{video.shares || 0}</span>
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="flex flex-col items-center gap-1"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                {isMuted ? <VolumeX className="w-6 h-6" /> : <Volume2 className="w-6 h-6" />}
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VideoFeed() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  const { data: videos = [], isLoading } = useQuery({
    queryKey: ['videos'],
    queryFn: () => base44.entities.VideoPost.list('-created_date', 50),
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollTop;
      const windowHeight = window.innerHeight;
      const newIndex = Math.round(scrollPosition / windowHeight);
      setActiveIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-black">
        <div className="text-white text-xl">טוען סרטונים...</div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="h-screen flex items-center justify-center bg-black" dir="rtl">
        <div className="text-center text-white">
          <h2 className="text-2xl font-bold mb-2">עדיין אין סרטונים</h2>
          <p className="text-white/60">היה הראשון להעלות!</p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-screen overflow-y-scroll snap-y snap-mandatory"
      style={{ scrollSnapType: 'y mandatory' }}
    >
      {videos.map((video, index) => (
        <VideoCard
          key={video.id}
          video={video}
          isActive={index === activeIndex}
        />
      ))}
    </div>
  );
}