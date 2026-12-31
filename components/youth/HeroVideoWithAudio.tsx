"use client";

import { useRef, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

export default function HeroVideoWithAudio({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  function toggleAudio() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
      <button
        type="button"
        onClick={toggleAudio}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute bottom-4 right-4 z-10 flex items-center justify-center w-10 h-10 rounded-full bg-navy-dark/70 text-white backdrop-blur-sm hover:bg-navy-dark/90 transition-colors"
      >
        {muted ? <FiVolumeX className="w-4 h-4" /> : <FiVolume2 className="w-4 h-4" />}
      </button>
    </>
  );
}
