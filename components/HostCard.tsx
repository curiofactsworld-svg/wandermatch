'use client';

import { useRef, useState } from 'react';
import {
  motion, useMotionValue, useTransform, animate, type PanInfo,
} from 'framer-motion';
import { Star, X, Heart, MessageCircle, ChevronDown, Shield, Home } from 'lucide-react';
import type { Host } from '@/lib/types';
import {
  personalityEmoji, personalityLabel,
  accommodationLabel, accommodationIcon,
} from '@/lib/data';
import HostDetail from './HostDetail';

interface HostCardProps {
  host: Host;
  compatibility: number;
  onLike: () => void;
  onPass: () => void;
  isTop: boolean;
  index: number;
}

const SWIPE_THRESHOLD = 110;
const SWIPE_VELOCITY = 450;

export default function HostCard({
  host, compatibility, onLike, onPass, isTop, index,
}: HostCardProps) {
  const [showDetail, setShowDetail] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-280, 280], [-22, 22]);
  const likeOpacity = useTransform(x, [20, 110], [0, 1]);
  const nopeOpacity = useTransform(x, [-110, -20], [1, 0]);
  const cardOpacity = useTransform(x, [-380, -180, 0, 180, 380], [0, 1, 1, 1, 0]);

  const compatColor = compatibility >= 85 ? '#10b981' : compatibility >= 65 ? '#f59e0b' : '#f43f5e';

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > SWIPE_VELOCITY) {
      animate(x, 650, { duration: 0.3 });
      setTimeout(onLike, 280);
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -SWIPE_VELOCITY) {
      animate(x, -650, { duration: 0.3 });
      setTimeout(onPass, 280);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 22 });
    }
  }

  function handleLike() { animate(x, 650, { duration: 0.3 }); setTimeout(onLike, 280); }
  function handlePass() { animate(x, -650, { duration: 0.3 }); setTimeout(onPass, 280); }

  const scale = isTop ? 1 : 1 - index * 0.04;
  const yOffset = isTop ? 0 : index * 14;

  return (
    <>
      <motion.div
        style={{
          x: isTop ? x : 0,
          rotate: isTop ? rotate : 0,
          opacity: isTop ? cardOpacity : 1,
          scale,
          y: yOffset,
          zIndex: 10 - index,
        }}
        drag={isTop}
        dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
        dragElastic={0.88}
        onDragEnd={handleDragEnd}
        className="absolute inset-0 cursor-grab active:cursor-grabbing"
      >
        <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl select-none bg-gray-900">
          {/* Host photo */}
          <img
            src={host.avatar}
            alt={host.name}
            className="absolute inset-0 w-full h-full object-cover object-top"
            draggable={false}
            style={{ objectPosition: '50% 20%' }}
          />

          {/* Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/10" />

          {/* LIKE / NOPE */}
          {isTop && (
            <>
              <motion.div style={{ opacity: likeOpacity }}
                className="absolute top-16 left-6 border-4 border-emerald-400 rounded-2xl px-5 py-2 -rotate-12">
                <span className="text-emerald-400 text-3xl font-black tracking-wider">MATCH</span>
              </motion.div>
              <motion.div style={{ opacity: nopeOpacity }}
                className="absolute top-16 right-6 border-4 border-rose-400 rounded-2xl px-5 py-2 rotate-12">
                <span className="text-rose-400 text-3xl font-black tracking-wider">PASSER</span>
              </motion.div>
            </>
          )}

          {/* Top badges */}
          <div className="absolute top-5 left-4 right-4 flex justify-between items-start">
            <div className="flex flex-col gap-2">
              {host.isAmbassador && (
                <div className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full px-3 py-1.5 shadow-lg">
                  <span className="text-xs">👑</span>
                  <span className="text-white text-xs font-black tracking-wide">AMBASSADEUR</span>
                </div>
              )}
              <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: compatColor }} />
                <span className="text-white text-xs font-bold">{compatibility}% compatible</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-3 py-1.5">
              <Star size={11} className="text-amber-400 fill-amber-400" />
              <span className="text-white text-xs font-semibold">{host.rating}</span>
              <span className="text-white/50 text-xs">({host.reviewCount})</span>
            </div>
          </div>

          {/* Bottom info */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            {/* Name & location */}
            <div className="flex items-end justify-between mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-white text-3xl font-black">{host.name}</h2>
                  <span className="text-white/70 text-xl font-light">{host.age}</span>
                  {host.verified && <Shield size={16} className="text-blue-400 fill-blue-400/20" />}
                </div>
                <p className="text-white/70 text-sm font-medium">
                  {host.flag} {host.city}, {host.country}
                </p>
              </div>
              <div className="text-right">
                <p className="text-orange-400 text-xl font-black">{host.accommodation.pricePerNight}€</p>
                <p className="text-white/40 text-xs">/ nuit</p>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-white/80 text-sm italic mb-3">"{host.tagline}"</p>

            {/* Personality tags */}
            <div className="flex flex-wrap gap-2 mb-3">
              {host.personalityStyle.map((s) => (
                <span key={s} className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-3 py-1 text-white text-xs font-medium">
                  {personalityEmoji[s]} {personalityLabel[s]}
                </span>
              ))}
            </div>

            {/* Accommodation & stats row */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5">
                <span className="text-sm">{accommodationIcon[host.accommodation.type]}</span>
                <span className="text-white/70 text-xs">{accommodationLabel[host.accommodation.type]}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-3 py-1.5">
                <Home size={11} className="text-white/60" />
                <span className="text-white/70 text-xs">{host.guestsHosted} voyageurs accueillis</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-between gap-3">
              <motion.button onClick={handlePass} whileTap={{ scale: 0.9 }}
                className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                <X size={24} className="text-rose-400" strokeWidth={2.5} />
              </motion.button>

              <motion.button
                onClick={() => setShowDetail(true)}
                whileTap={{ scale: 0.97 }}
                className="flex-1 h-14 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center gap-2"
              >
                <ChevronDown size={16} className="text-white/70" />
                <span className="text-white/80 text-sm font-medium">Voir le profil complet</span>
              </motion.button>

              <motion.button onClick={handleLike} whileTap={{ scale: 0.9 }}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/40">
                <Heart size={24} className="text-white fill-white" />
              </motion.button>
            </div>

            {/* Match CTA */}
            {isTop && (
              <motion.button onClick={onLike} whileTap={{ scale: 0.98 }}
                className="w-full mt-3 py-3 rounded-2xl bg-gradient-to-r from-orange-500/30 to-rose-500/30 backdrop-blur-sm border border-white/15 flex items-center justify-center gap-2">
                <MessageCircle size={14} className="text-orange-300" />
                <span className="text-white/80 text-xs font-medium">
                  Matcher et commencer à discuter
                </span>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>

      {showDetail && (
        <HostDetail host={host} compatibility={compatibility} onClose={() => setShowDetail(false)} onLike={() => { setShowDetail(false); handleLike(); }} />
      )}
    </>
  );
}
