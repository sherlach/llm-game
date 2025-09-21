import { forwardRef, useImperativeHandle, useRef } from "react";

interface BackgroundMusicProps {
  src: string;
  volume?: number;
  loop?: boolean;
}

export interface BackgroundMusicRef {
  play: () => void;
  pause: () => void;
}

export const BackgroundMusic = forwardRef<BackgroundMusicRef, BackgroundMusicProps>(
  ({ src, volume = 0.3, loop = true }, ref) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useImperativeHandle(ref, () => ({
      play: () => {
        if (!audioRef.current) return;
        audioRef.current.volume = volume;
        audioRef.current.loop = loop;
        audioRef.current.play().catch((err) => {
          console.warn("Background music blocked:", err);
        });
      },
      pause: () => {
        audioRef.current?.pause();
      },
    }));

    return <audio ref={audioRef} src={src} />;
  }
);
