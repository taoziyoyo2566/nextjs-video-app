"use client";

import React, { useEffect, useRef } from "react";
import videojs from "video.js";
import Player from "video.js/dist/types/player"; // 引入类型以获得更好的 TS 支持
import "video.js/dist/video-js.css";

interface VideoEngineProps {
  src: string;
  poster?: string;
  className?: string;
}

export const VideoEngine: React.FC<VideoEngineProps> = ({
  src,
  poster,
  className,
}) => {
  const videoNodeRef = useRef<HTMLVideoElement | null>(null);
  const playerRef = useRef<Player | null>(null);

  // 1. 初始化与销毁 (Mount & Unmount)
  useEffect(() => {
    if (!videoNodeRef.current) return;

    // 确保不重复初始化
    if (!playerRef.current) {
      const player = videojs(videoNodeRef.current, {
        controls: true,
        autoplay: false,
        fluid: true,
        poster: poster, // 初始化时的封面
        sources: [
          {
            src: src,
            type: "application/x-mpegURL",
          },
        ],
        html5: {
          vhs: { overrideNative: true },
        },
      }, () => {
        videojs.log("HLS 引擎启动成功");
      });

      playerRef.current = player;
    }

    // 销毁逻辑：必须在这个 Effect 的 return 中
    return () => {
      if (playerRef.current && !playerRef.current.isDisposed()) {
        playerRef.current.dispose();
        playerRef.current = null;
      }
    };
  }, []); // 空依赖数组，只在挂载时运行一次初始化

  // 2. 监听属性变化 (Update)
  useEffect(() => {
    const player = playerRef.current;
    if (player && !player.isDisposed()) {
      // 更新流地址
      player.src({ src, type: "application/x-mpegURL" });
      
      // 更新封面 (如果有)
      if (poster) {
        player.poster(poster);
      }
    }
  }, [src, poster]); // 当 src 或 poster 变化时执行

  return (
    <div data-vjs-player>
      {/* 修正：使用 video 标签 */}
      <video 
        ref={videoNodeRef} 
        className={`video-js vjs-big-play-centered ${className || ''}`} 
        suppressHydrationWarning={true}
      />
    </div>
  );
};