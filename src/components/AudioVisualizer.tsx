/* eslint-disable */
"use client";

import React, { useEffect, useState } from 'react';

export default function AudioVisualizer({ isSpeaking, volumeLevel = 0 }: { isSpeaking: boolean, volumeLevel?: number }) {
  const [pulseHeights, setPulseHeights] = useState<number[]>([10, 10, 10, 10, 10]);

  useEffect(() => {
    if (isSpeaking) {
      // Create a wave effect around the center based on the volume
      // Vapi volume is normalized to 0-1.
      const baseHeight = Math.max(15, volumeLevel * 100);
      
      const heights = Array.from({ length: 5 }, (_, i) => {
        // center is i=2.
        const dist = Math.abs(i - 2);
        // decrease height further from center
        const falloff = 1 - (dist * 0.2); 
        const jitter = Math.random() * 10;
        return Math.max(10, Math.min(100, (baseHeight * falloff) + jitter));
      });
      
      setPulseHeights(heights);
    } else {
      setPulseHeights([10, 10, 10, 10, 10]);
    }
  }, [isSpeaking, volumeLevel]);

  return (
    <div className="flex items-end justify-center h-16 gap-1.5 w-full mx-auto my-6 min-h-[64px]">
      {pulseHeights.map((h, i) => (
        <div
          key={i}
          className="w-2.5 bg-gray-300 rounded-full transition-all duration-75 ease-out"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
