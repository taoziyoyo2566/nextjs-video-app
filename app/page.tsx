"use client";

import React from 'react';
// 引入我们架构中的 Player
import { Player } from '@/components/player';

export default function Home() {
  // 这里有两个测试源：
  // 1. publicSrc: 一个公网稳定的 HLS 测试源 (万一你自己生成的有问题，用这个兜底)
  // 2. localSrc: 你自己 FFmpeg 生成的文件 (放入 public/video/ 文件夹)

  const publicSrc = "https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8";
  // const localSrc = "/video/index.m3u8"; 

  return (
    <main className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-2xl font-bold mb-6 text-blue-400">
        阶段一：HLS 流媒体播放验证
      </h1>

      <div className="w-full max-w-4xl bg-black rounded-xl overflow-hidden border border-neutral-800 shadow-2xl">
        <Player
          src={publicSrc}
          poster="https://peach.blender.org/wp-content/uploads/title_anouncement.jpg?x11217"
        />
      </div>

      <div className="mt-6 text-neutral-400 text-sm max-w-2xl">
        <p>测试说明：</p>
        <ul className="list-disc pl-5 space-y-2 mt-2">
          <li>
            如果不报错且能播放，说明 Video.js 的 <b>VHS 引擎</b> 工作正常。
          </li>
          <li>
            {/* 方法1：用字符串包裹 (推荐，代码可读性最好) */}
            打开浏览器控制台 (F12) {'->'} Network {'->'} Filter 选 "Fetch/XHR"。
          </li>
          <li>
            点击播放，你会看到浏览器在<b>一个个地请求 .ts 文件</b>，而不是下载整个 mp4。
          </li>
          <li>
            这就实现了你想要的“分段加载”和“防直接下载”。
          </li>
        </ul>
      </div>
    </main>
  );
}