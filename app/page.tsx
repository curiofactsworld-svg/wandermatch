'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Bell, SlidersHorizontal } from 'lucide-react';
import SwipeCard from '@/components/SwipeCard';
import MatchModal from '@/components/MatchModal';
import BottomNav from '@/components/BottomNav';
import Onboarding from '@/components/Onboarding';
import {
  experiences,
  travelers,
  computeCompatibility,
} from '@/lib/data';
import type { Experience, TravelerProfile, TravelStyle } from '@/lib/types';

export default function DiscoverPage() {
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  const [userStyles, setUserStyles] = useState<TravelStyle[]>(['aventure', 'culture', 'gastronomie']);
  const [stack, setStack] = useState(experiences);
  const [matchCount, setMatchCount] = useState(2);
  const [matchModal, setMatchModal] = useState<{
    open: boolean;
    experience: Experience | null;
    traveler: TravelerProfile | null;
  }>({ open: false, experience: null, traveler: null });

  useEffect(() => {
    const done = localStorage.getItem('wandermatch_onboarded');
    const styles = localStorage.getItem('wandermatch_styles');
    if (done) {
      if (styles) setUserStyles(JSON.parse(styles));
      setOnboarded(true);
    } else {
      setOnboarded(false);
    }
  }, []);

  function handleOnboardingComplete(styles: TravelStyle[]) {
    setUserStyles(styles);
    setOnboarded(true);
  }

  const visibleCards = stack.slice(0, 3);

  function handleLike() {
    const top = stack[0];
    if (!top) return;
    const shouldMatch = Math.random() < 0.4;
    if (shouldMatch) {
      const randomTraveler = travelers[Math.floor(Math.random() * travelers.length)];
      setMatchModal({ open: true, experience: top, traveler: randomTraveler });
      setMatchCount((c) => c + 1);
    }
    setStack((prev) => prev.slice(1));
  }

  function handlePass() {
    setStack((prev) => prev.slice(1));
  }

  function handleSuperLike() {
    const top = stack[0];
    if (!top) return;
    const randomTraveler = travelers[Math.floor(Math.random() * travelers.length)];
    setMatchModal({ open: true, experience: top, traveler: randomTraveler });
    setMatchCount((c) => c + 1);
    setStack((prev) => prev.slice(1));
  }

  // Avoid flash before localStorage check
  if (onboarded === null) return null;

  return (
    <div className="relative min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto">
      {!onboarded && <Onboarding onComplete={handleOnboardingComplete} />}
      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-14 pb-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900">
            Wander<span className="text-orange-500">Match</span>
          </h1>
          <p className="text-gray-400 text-xs mt-0.5">
            {stack.length} expériences disponibles
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center">
            <SlidersHorizontal size={18} className="text-gray-500" />
          </button>
          <button className="w-10 h-10 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center">
            <Bell size={18} className="text-gray-500" />
          </button>
        </div>
      </header>

      {/* Filter pills */}
      <div className="flex gap-2 px-5 pb-4 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {['Tous', '🧗 Aventure', '🏛️ Culture', '🍽️ Gastro', '🌿 Nature'].map(
          (tag, i) => (
            <button
              key={tag}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                i === 0
                  ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-200'
              }`}
            >
              {tag}
            </button>
          )
        )}
      </div>

      {/* Card stack */}
      <div className="relative mx-5" style={{ height: 530 }}>
        <AnimatePresence>
          {stack.length === 0 ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center bg-white rounded-3xl shadow-sm border border-gray-100">
              <span className="text-6xl">🌍</span>
              <h3 className="text-gray-900 text-xl font-bold">Vous avez tout vu !</h3>
              <p className="text-gray-400 text-sm">Revenez bientôt pour de nouvelles expériences</p>
              <button
                onClick={() => setStack(experiences)}
                className="mt-2 px-6 py-3 bg-orange-500 text-white rounded-2xl font-semibold text-sm shadow-lg"
              >
                Recommencer
              </button>
            </div>
          ) : (
            [...visibleCards].reverse().map((exp, reversedIdx) => {
              const idx = visibleCards.length - 1 - reversedIdx;
              const compatibility = computeCompatibility(userStyles, exp.type);
              return (
                <SwipeCard
                  key={exp.id}
                  experience={exp}
                  compatibility={compatibility}
                  onLike={handleLike}
                  onPass={handlePass}
                  onSuperLike={handleSuperLike}
                  isTop={idx === 0}
                  index={idx}
                />
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Swipe hint */}
      {stack.length > 0 && (
        <div className="flex items-center justify-center gap-6 mt-5 pb-24 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full border border-rose-300 flex items-center justify-center text-rose-400 text-[10px]">✕</div>
            <span>Passer</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center text-white text-[10px]">♥</div>
            <span>J'y vais !</span>
          </div>
        </div>
      )}

      <BottomNav matchCount={matchCount} />

      <MatchModal
        isOpen={matchModal.open}
        experience={matchModal.experience}
        traveler={matchModal.traveler}
        onClose={() => setMatchModal({ open: false, experience: null, traveler: null })}
      />
    </div>
  );
}
