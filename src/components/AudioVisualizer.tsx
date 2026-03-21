/* eslint-disable */
"use client";

import React, { useEffect, useState } from 'react';

export default function AudioVisualizer({ isSpeaking }: { isSpeaking: boolean }) {
  const [pulseHeights, setPulseHeights] = useState<number[]>([10, 10, 10, 10, 10]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSpeaking) {
      interval = setInterval(() => {
        setPulseHeights(Array.from({ length: 5 }, () => Math.max(20, Math.random() * 100)));
      }, 150);
    } else {
      setPulseHeights([10, 10, 10, 10, 10]);
    }
    return () => clearInterval(interval);
  }, [isSpeaking]);

  return (
    <div className="flex items-end justify-center h-16 gap-1.5 w-full mx-auto my-6 min-h-[64px]">
      {pulseHeights.map((h, i) => (
        <div
          key={i}
          className="w-2.5 bg-gray-300 rounded-full transition-all duration-150 ease-in-out"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
