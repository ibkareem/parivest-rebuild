"use client";

import React, { useState, useCallback, useRef } from "react";
import { ContentfulImage } from "./ContentfulImage";

// Helper to ensure protocol-relative URLs work
const httpsify = (url?: string) =>
  url ? (url.startsWith("//") ? `https:${url}` : url) : "";

// Type definitions for the fields passed from Contentful
type ContentfulAsset = {
  fields?: {
    file?: {
      url?: string;
      details?: {
        image?: {
          width?: number;
          height?: number;
        };
      };
    };
  };
};

export type TutorialCardProps = {
  post: {
    name: string;
    excerpt?: string;
    dateAndTime?: string;
    thumbnail?: ContentfulAsset;
    video?: ContentfulAsset;
  };
  removeExecerpt?: boolean;
};

export default function TutorialCard({
  post,
  removeExecerpt,
}: TutorialCardProps) {
  const { name, excerpt, dateAndTime } = post || {};

  const thumbUrl = httpsify(post?.thumbnail?.fields?.file?.url);
  const videoUrl = httpsify(post?.video?.fields?.file?.url);

  const thumbW = post?.thumbnail?.fields?.file?.details?.image?.width;
  const thumbH = post?.thumbnail?.fields?.file?.details?.image?.height;

  const [isPlaying, setIsPlaying] = useState(false);
  const vidRef = useRef<HTMLVideoElement>(null);

  const pauseOthers = (current: HTMLVideoElement | null) => {
    document.querySelectorAll("video.tutorial-video").forEach((v) => {
      const vid = v as HTMLVideoElement;
      if (vid !== current) vid.pause();
    });
  };

  const handlePlay = useCallback(() => {
    if (!videoUrl) return;
    setIsPlaying(true);
    // Kick playback immediately after the video mounts
    requestAnimationFrame(async () => {
      const el = vidRef.current;
      if (!el) return;
      pauseOthers(el);
      try {
        await el.play();
      } catch {
        el.muted = true;
        try {
          await el.play();
        } catch {}
      }
    });
  }, [videoUrl]);

  function formatDate(value?: string): string | null {
    if (!value) return null;
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return null;
    return d.toLocaleDateString("en-NG", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  const aspect = thumbW && thumbH ? `${thumbW} / ${thumbH}` : undefined;
  const formattedDate = formatDate(dateAndTime);

  return (
    <div className="cursor-pointer bg-white rounded-lg p-2 sm:p-4 border border-transparent hover:border-gray-100 hover:shadow-sm transition-all">
      <div
        className="relative rounded-lg overflow-hidden bg-gray-100"
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        {videoUrl && isPlaying ? (
          <video
            ref={vidRef}
            className="tutorial-video absolute inset-0 w-full h-full object-contain"
            src={videoUrl}
            poster={thumbUrl}
            controls
            playsInline
            autoPlay
            preload="metadata"
            onPlay={() => pauseOthers(vidRef.current)}
            onEnded={() => setIsPlaying(false)}
            onError={(e) => {
              const el = e.currentTarget;
              console.error("Video error", {
                error: el.error,
                src: el.currentSrc,
                networkState: el.networkState,
                readyState: el.readyState,
              });
            }}
          />
        ) : (
          <div className="absolute inset-0">
            <ContentfulImage
              src={thumbUrl}
              alt={`Cover image for ${name}`}
              width={thumbW}
              height={thumbH}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {!!videoUrl && (
              <button
                type="button"
                aria-label="Play video"
                onClick={handlePlay}
                className="absolute inset-0 grid place-items-center bg-black/0 hover:bg-black/20 focus:bg-black/20 focus:outline-none transition-colors"
              >
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/90 shadow-lg transition-transform hover:scale-105">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="w-8 h-8 text-gray-900 ml-1"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7L8 5z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* BODY */}
      <div className="mt-4">
        <p className="text-[#2F363F] font-bold text-[18px] sm:text-[20px] leading-tight">
          {name}
        </p>

        {!removeExecerpt && excerpt && (
          <p className="text-[#7E8997] text-[14px] sm:text-[16px] mt-2 line-clamp-2">
            {excerpt}
          </p>
        )}

        {dateAndTime && (
          <p className="text-[#7E8997] text-[13px] sm:text-[14px] mt-4">
            <span className="blog-post-meta-item">{formattedDate}</span>
          </p>
        )}
      </div>
    </div>
  );
}
