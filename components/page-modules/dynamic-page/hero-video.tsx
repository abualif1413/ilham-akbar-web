"use client";

import MuxVideo from "@mux/mux-video-react";
import { LucidePause, LucidePlay } from "lucide-react";
import { useRef, useState } from "react";
import { HeroProps } from "./hero";
import classNames from "classnames";

export default function HeroVideo({ videoHook }: Pick<HeroProps, "videoHook">) {
  const playerRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  if (!videoHook || !videoHook.videoUrl) {
    return null;
  }

  const togglePlay = () => {
    const player = playerRef.current;
    if (!player) return;

    if (player.paused) {
      player.play();
    } else {
      player.pause();
    }
  };

  return (
    <div className="w-full flex flex-col">
      <button
        className="group cursor-pointer relative w-full border bg-surface-container-low overflow-hidden text-left focus:outline-none aspect-video rounded-2xl border-stone-900/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.6),0_4px_24px_-4px_rgba(28,25,23,0.06),0_12px_40px_-6px_rgba(28,25,23,0.08)]"
        id="video-intro-trigger"
        type="button"
        onClick={togglePlay}
      >
        <MuxVideo
          src={videoHook?.videoUrl}
          playsInline
          ref={playerRef}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="aspect-video w-full object-cover transition-transform duration-500 hover:scale-[1.02] rounded-2xl"
        />

        <div className="absolute inset-0 bg-on-surface/10 group-hover:bg-on-surface/20 transition-colors flex items-center justify-center">
          <span
            className={classNames(
              "w-14 h-14 rounded-full bg-on-surface flex items-center justify-center shadow-md text-on-primary transition-colors",
              {
                "opacity-0 group-hover:opacity-100": isPlaying,
              },
            )}
          >
            {isPlaying ? <LucidePause size={26} /> : <LucidePlay size={28} />}
          </span>
        </div>
      </button>

      {videoHook.videoCaption && (
        <p className="font-label-md text-label-md text-on-surface-variant mt-space-sm">
          {videoHook.videoCaption}
        </p>
      )}
    </div>
  );
}
