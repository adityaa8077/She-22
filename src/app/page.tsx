'use client';

import { useEffect, useState } from 'react';
import NetflixNavbar from '@/components/NetflixNavbar';
import HeroSection from '@/components/HeroSection';
import TheQuietGrind from '@/components/TheQuietGrind';
import VisionaryAction from '@/components/VisionaryAction';
import DestinationGoogle from '@/components/DestinationGoogle';
import HeartBehindBrilliance from '@/components/HeartBehindBrilliance';
import FinaleSection from '@/components/FinaleSection';
import LoadingScreen from '@/components/LoadingScreen';
import ParticleBackground from '@/components/ParticleBackground';

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for dramatic effect
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen loading={loading} />
      <NetflixNavbar />
      <main className="relative min-h-screen">
        <ParticleBackground />
        <HeroSection />
        <TheQuietGrind />
        <VisionaryAction />
        <DestinationGoogle />
        <HeartBehindBrilliance />
        <FinaleSection />
      </main>
    </>
  );
}
