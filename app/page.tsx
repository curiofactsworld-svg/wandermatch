'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bell, SlidersHorizontal, MapPin } from 'lucide-react';
import HostCard from '@/components/HostCard';
import MatchModal from '@/components/MatchModal';
import BottomNav from '@/components/BottomNav';
import Onboarding from '@/components/Onboarding';
import { hosts, computeCompatibility, currentUser, initialMatches } from '@/lib/data';
import type { Host, PersonalityStyle } from '@/lib/types';

export default function DiscoverPage() {
  const [onboarded, setOnboarded] = useState<boolean | null>(null);
  const [userStyles, setUserStyles] = useState<PersonalityStyle[]>(currentUser.personalityStyle);
  const [stack, setStack] = useState(hosts);
  const [matchCount, setMatchCount] = useState(initialMatches.length);
  const [matchModal, setMatchModal] = useState<{ open: boolean; host: Host | null }>({
    open: false, host: null,
  });
  const [activeFilter, setActiveFilter] = useState('Tous');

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

  function handleOnboardingComplete(styles: PersonalityStyle[]) {
    setUserStyles(styles);
    setOnboarded(true);
  }

  function handleLike() {
    const top = stack[0];
    if (!top) return;
    setMatchModal({ open: true, host: top });
    setMatchCount((c) => c + 1);
    setStack((prev) => prev.slice(1));
  }

  function handlePass() {
    setStack((prev) => prev.slice(1));
  }

  const visibleCards = stack.slice(0, 3);
  const filters = ['Tous', '🧘 Zen', '🧗 Aventure', '🎨 Artiste', '🍽️ Foodie', '🌿 Nature'];

  if (onboarded === null) return null;

  return (
    <div className="relative min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto">
      {!onboarded && <Onboarding onComplete={handleOnboardingComplete} />}

      {/* Header */}
      <header className="flex items-center justify-between px-5 pt-14 pb-3">
        <div>
          <h1 className="text-2xl font-black text-gray-900">
            Wander<span className="text-orange-500">Match</span>
          </h1>
          <div className="flex items-center gap-1 mt-0.5">
            <MapPin size={11} className="text-orange-400" />
            <p className="text-gray-400 text-xs">{stack.length} hôtes disponibles</p>
          </div>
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

      {/* Filters */}
      <div className="flex gap-2 px-5 pb-4 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
        {filters.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              activeFilter === tag
                ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                : 'bg-white text-gray-600 border-gray-200'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Card stack */}
      <div className="relative mx-5" style={{ height: 550 }}>
        <AnimatePresence>
          {stack.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center bg-white rounded-3xl shadow-sm border border-gray-100"
            >
              <span className="text-6xl">🌍</span>
              <h3 className="text-gray-900 text-xl font-bold">Tous les hôtes vus !</h3>
              <p className="text-gray-400 text-sm px-6">
                Tu as exploré tous les hôtes disponibles. Reviens bientôt !
              </p>
              <button
                onClick={() => setStack(hosts)}
                className="mt-2 px-6 py-3 bg-orange-500 text-white rounded-2xl font-semibold text-sm shadow-lg"
              >
                Recommencer
              </button>
            </motion.div>
          ) : (
            [...visibleCards].reverse().map((host, reversedIdx) => {
              const idx = visibleCards.length - 1 - reversedIdx;
              const compatibility = computeCompatibility(userStyles, host.personalityStyle);
              return (
                <HostCard
                  key={host.id}
                  host={host}
                  compatibility={compatibility}
                  onLike={handleLike}
                  onPass={handlePass}
                  isTop={idx === 0}
                  index={idx}
                />
              );
            })
          )}
        </AnimatePresence>
      </div>

      {/* Hint */}
      {stack.length > 0 && (
        <div className="flex items-center justify-center gap-6 mt-4 pb-24 text-xs text-gray-400">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full border border-rose-300 flex items-center justify-center text-rose-400 text-[10px]">✕</div>
            <span>Passer</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-gray-200" />
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center text-white text-[10px]">♥</div>
            <span>Matcher</span>
          </div>
        </div>
      )}

      <BottomNav matchCount={matchCount} />

      <MatchModal
        isOpen={matchModal.open}
        host={matchModal.host}
        onClose={() => setMatchModal({ open: false, host: null })}
      />
    </div>
  );
}
