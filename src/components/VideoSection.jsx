import React, { useRef, useState, useEffect } from 'react';
import { Eye, MonitorPlay, Volume2, VolumeX, Heart, Flame, Star, ThumbsUp } from 'lucide-react';
import Hls from 'hls.js';
import { useLiveContext } from '../context/LiveContext';
import './VideoSection.css';

export function VideoSection() {
  const { viewers, emojis, triggerReaction } = useLiveContext();
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Fluxo de transmissão ao vivo contínuo (Red Bull TV Live)
    const videoSrc = "https://rbmn-live.akamaized.net/hls/live/590964/BoRB-AT/master.m3u8";

    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(videoSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(e => console.log("Autoplay bloqueado:", e));
      });
      return () => hls.destroy();
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      // Suporte nativo do Safari
      video.src = videoSrc;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch(e => console.log("Autoplay bloqueado:", e));
      });
    }
  }, []);

  const togglePip = async () => {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (videoRef.current) {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (error) {
      console.error('Failed to toggle PiP:', error);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <div className="video-section group">
      <div className="video-background">
        <video 
          ref={videoRef}
          autoPlay 
          muted={isMuted}
          className="video-img"
        />
      </div>

      {emojis.map(e => (
        <div key={e.id} className="floating-emoji" style={{ left: `${e.left}%` }}>
          {e.type === 'heart' && <Heart size={24} fill="#ff4b4b" color="#ff4b4b" />}
          {e.type === 'flame' && <Flame size={24} fill="#ff9800" color="#ff9800" />}
          {e.type === 'star' && <Star size={24} fill="#ffeb3b" color="#ffeb3b" />}
          {e.type === 'thumb' && <ThumbsUp size={24} fill="#03a9f4" color="#03a9f4" />}
        </div>
      ))}

      <div className="video-overlay top-left">
        <div className="live-badge">
          <span className="live-dot"></span> AO VIVO
        </div>
      </div>

      <div className="video-overlay top-right">
        <div className="viewers-badge">
          <Eye size={16} /> {viewers}
        </div>
        <div className="profile-icon">L</div>
      </div>

      <div className="video-overlay bottom-center control-panel">
        <div className="floating-screen-control glass-panel">
          <button className="float-btn" onClick={togglePip}>
            Tela flutuante <MonitorPlay size={16} style={{ marginLeft: '8px' }} />
          </button>
          
          <button className="volume-btn" onClick={toggleMute} style={{ marginLeft: '8px' }}>
            {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>

          <div className="reaction-bar">
            <button className="reaction-btn" onClick={() => triggerReaction('heart')}>
              <Heart size={16} color="#ff4b4b" />
            </button>
            <button className="reaction-btn" onClick={() => triggerReaction('flame')}>
              <Flame size={16} color="#ff9800" />
            </button>
            <button className="reaction-btn" onClick={() => triggerReaction('star')}>
              <Star size={16} color="#ffeb3b" />
            </button>
            <button className="reaction-btn" onClick={() => triggerReaction('thumb')}>
              <ThumbsUp size={16} color="#03a9f4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
