'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import GtaFlipUnit from '@/components/GtaFlipUnit';

export default function Home() {
  const releaseDate = new Date(Date.UTC(2026, 10, 19, 0, 0, 0)); // November 19, 2026

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = releaseDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* Background video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: 'blur(8px)' }}
      >
        <source src="/gta6-background.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark overlay - increased for better visibility */}
      <div className="absolute inset-0 bg-black/70" />

      {/* Countdown content */}
      <div className="relative z-10 w-full max-w-6xl px-4 flex flex-col items-center justify-center h-full">
        {/* GTA 6 logo at the top */}
        <Image
          src="/gta6-logo.png"
          alt="GTA 6 Logo"
          width={400}
          height={133}
          className="mb-4 object-contain"
        />


        <p className="text-white/80 text-sm md:text-base mt-2 text-center">
          Release Date: November 19, 2026 (UTC)
        </p>

        {/* Full-width clock row */}
        <div className="mt-1 w-full flex justify-center items-center gap-4 sm:gap-6 md:gap-8">
          <GtaFlipUnit value={timeLeft.days} label="DAYS" showColon />
          <GtaFlipUnit value={timeLeft.hours} label="HOURS" showColon />
          <GtaFlipUnit value={timeLeft.minutes} label="MINUTES" showColon />
          <GtaFlipUnit value={timeLeft.seconds} label="SECONDS" showColon={false} />
        </div>
      </div>
    </main>
  );
}
