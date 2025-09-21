import { useEffect, useRef } from "react";

interface BackgroundMusicProps {
  src: string;
  volume?: number; // 0.0 to 1.0
  loop?: boolean;
}

export function BackgroundMusic({
  src,
  volume = 0.3,
  loop = true,
}: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.volume = volume;
    audioRef.current.loop = loop;
    audioRef.current.play().catch((err) => {
      console.warn("Background music autoplay prevented:", err);
    });

    return () => {
      audioRef.current?.pause();
    };
  }, [src, volume, loop]);

  return <audio ref={audioRef} src={src} />;
}
