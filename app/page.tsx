'use client';

import React from 'react';
import MountainHero3D from './componenets/hero/MountainHero3D';
import WorkShowcase from './componenets/showcase/WorkShowcase';
import StorySection from './componenets/story/StorySection';

export default function Home() {
  return (
    <div className="bg-alpine-obsidian text-alpine-cream">
      <MountainHero3D />
      <WorkShowcase />
      <StorySection />
    </div>
  );
}
