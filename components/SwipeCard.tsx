'use client';

import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useTransform,
  animate,
  PanInfo,
} from 'framer-motion';
import { Star, Clock, Users, ChevronUp, X, Heart, Zap } from 'lucide-react';
import type { Experience } from '@/lib/types';
import { styleEmoji, styleLabel } from '@/lib/data';
import BookingModal from '@/components/BookingModal';

interface SwipeCardProps {
  experience: Experience;
  compatibility: number;
  onLike: () => void;
  onPass: () => void;
  onSuperLike: () => void;
  isTop: boolean;
  index: number;
}

const SWIPE_THRESHOLD = 120;
const SWIPE_VELOCITY = 500;

export default function SwipeCard({
  experience,
  compatibility,
  onLike,
  onPass,
  onSuperLike,
  isTop,
  index,
}: SwipeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [booking, setBooking] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const constraintsRef = useRef(null);

  const rotate = useTransform(x, [-300, 300], [-25, 25]);
  const likeOpacity = useTransform(x, [20, 120], [0, 1]);
  const nopeOpacity = useTransform(x, [-120, -20], [1, 0]);
  const cardOpacity = useTransform(
    x,
    [-400, -200, 0, 200, 400],
    [0, 1, 1, 1, 0]
  );

  const compatColor =
    compatibility >= 80
      ? 'text-emerald-400'
      : compatibility >= 60
      ? 'text-amber-400'
      : 'text-rose-400';

  const compatBg =
    compatibility >= 80
      ? 'bg-emerald-500/20 border-emerald-500/40'
      : compatibility >= 60
      ? 'bg-amber-500/20 border-amber-500/40'
      : 'bg-rose-500/20 border-rose-500/40';

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (
      info.offset.x > SWIPE_THRESHOLD ||
      info.velocity.x > SWIPE_VELOCITY
    ) {
      animate(x, 600, { duration: 0.3 });
      setTimeout(onLike, 300);
    } else if (
      info.offset.x < -SWIPE_THRESHOLD ||
      info.velocity.x < -SWIPE_VELOCITY
    ) {
      animate(x, -600, { duration: 0.3 });
      setTimeout(onPass, 300);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 20 });
      animate(y, 0, { type: 'spring', stiffness: 300, damping: 20 });
    }
  }

  function handleLikeBtn() {
    animate(x, 600, { duration: 0.35 });
    setTimeout(onLike, 350);
  }

  function handlePassBtn() {
    animate(x, -600, { duration: 0.35 });
    setTimeout(onPass, 350);
  }

  function handleSuperLikeBtn() {
    setBooking(true);
  }

  const cardScale = isTop ? 1 : 1 - index * 0.04;
  const cardY = isTop ? 0 : index * 12;

  return (
    <motion.div
      ref={constraintsRef}
      style={{
        x: isTop ? x : 0,
        y: isTop ? y : cardY,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? cardOpacity : 1,
        scale: cardScale,
        zIndex: 10 - index,
      }}
      drag={isTop ? true : false}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
      whileTap={{ cursor: 'grabbing' }}
    >
      <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl select-none">
        {/* Background image */}
        <img
          src={experience.image}
          alt={experience.title}
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

        {/* LIKE overlay */}
        {isTop && (
          <motion.div
            style={{ opacity: likeOpacity }}
            className="absolute top-16 left-8 border-4 border-emerald-400 rounded-2xl px-4 py-2 rotate-[-12deg]"
          >
            <span className="text-emerald-400 text-3xl font-black tracking-wider">
              LIKE
            </span>
          </motion.div>
        )}

        {/* NOPE overlay */}
        {isTop && (
          <motion.div
            style={{ opacity: nopeOpacity }}
            className="absolute top-16 right-8 border-4 border-rose-400 rounded-2xl px-4 py-2 rotate-[12deg]"
          >
            <span className="text-rose-400 text-3xl font-black tracking-wider">
              NOPE
            </span>
          </motion.div>
        )}

        {/* Top badges */}
        <div className="absolute top-5 left-4 right-4 flex items-start justify-between">
          <div className="flex flex-col gap-2">
            {/* Compatibility badge */}
            <div
              className={`flex items-center gap-1.5 backdrop-blur-md border rounded-full px-3 py-1.5 ${compatBg}`}
            >
              <span className={`text-xs font-bold ${compatColor}`}>
                {compatibility}% compatible
              </span>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 bg-white/20 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/30">
            <Star size={12} className="text-amber-400 fill-amber-400" />
            <span className="text-white text-xs font-semibold">
              {experience.rating}
            </span>
            <span className="text-white/60 text-xs">
              ({experience.reviewCount})
            </span>
          </div>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          {/* Location */}
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl">{experience.flag}</span>
            <span className="text-white/80 text-sm font-medium">
              {experience.location}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-white text-2xl font-bold leading-tight mb-3">
            {experience.title}
          </h2>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {experience.type.map((t) => (
              <span
                key={t}
                className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1 text-white text-xs font-medium"
              >
                {styleEmoji[t]} {styleLabel[t]}
              </span>
            ))}
          </div>

          {/* Guide + meta */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <img
                src={experience.guide.avatar}
                alt={experience.guide.name}
                className="w-8 h-8 rounded-full border-2 border-white/50 object-cover"
              />
              <div>
                <p className="text-white text-xs font-semibold">
                  {experience.guide.name}
                </p>
                <p className="text-white/60 text-[10px]">
                  {experience.guide.trips} voyages guidés
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-white/70">
                <Clock size={12} />
                <span className="text-xs">{experience.duration}</span>
              </div>
              <div className="flex items-center gap-1 text-white/70">
                <Users size={12} />
                <span className="text-xs">{experience.groupSize}</span>
              </div>
            </div>
          </div>

          {/* Price + action buttons */}
          <div className="flex items-center justify-between">
            {/* Pass */}
            <motion.button
              onClick={handlePassBtn}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-lg"
            >
              <X size={24} className="text-rose-400" strokeWidth={2.5} />
            </motion.button>

            {/* Price */}
            <div className="text-center">
              <span className="text-white text-2xl font-black">
                {experience.price}
                {experience.currency}
              </span>
              <p className="text-white/60 text-xs">/ personne</p>
            </div>

            {/* Like */}
            <motion.button
              onClick={handleLikeBtn}
              whileTap={{ scale: 0.9 }}
              className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/40"
            >
              <Heart size={24} className="text-white fill-white" />
            </motion.button>
          </div>

          {/* Super like hint */}
          {isTop && (
            <motion.button
              onClick={handleSuperLikeBtn}
              whileTap={{ scale: 0.9 }}
              className="w-full mt-3 py-2 rounded-2xl bg-gradient-to-r from-blue-500/30 to-purple-500/30 backdrop-blur-sm border border-white/20 flex items-center justify-center gap-2"
            >
              <Zap size={14} className="text-blue-300" />
              <span className="text-white/80 text-xs font-medium">
                Super Like — Réserver maintenant
              </span>
            </motion.button>
          )}
        </div>

        {/* Expand button */}
        {isTop && (
          <motion.button
            onClick={() => setExpanded(!expanded)}
            className="absolute top-1/2 right-4 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30"
          >
            <ChevronUp
              size={16}
              className={`text-white transition-transform ${expanded ? 'rotate-180' : ''}`}
            />
          </motion.button>
        )}

        {/* Booking modal */}
        {isTop && (
          <BookingModal
            isOpen={booking}
            experience={experience}
            onClose={() => setBooking(false)}
          />
        )}

        {/* Expanded detail panel */}
        {isTop && expanded && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            className="absolute inset-0 bg-gray-900/95 backdrop-blur-md rounded-3xl p-6 overflow-y-auto"
          >
            <button
              onClick={() => setExpanded(false)}
              className="absolute top-5 right-5 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
            >
              <X size={16} className="text-white" />
            </button>
            <h3 className="text-white text-xl font-bold mb-1">
              {experience.title}
            </h3>
            <p className="text-white/60 text-sm mb-4">
              {experience.location} • {experience.country}
            </p>
            <p className="text-white/80 text-sm leading-relaxed mb-5">
              {experience.description}
            </p>
            <h4 className="text-white font-semibold mb-2">Points forts</h4>
            <ul className="space-y-2 mb-5">
              {experience.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-white/70 text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white/10 rounded-2xl p-3 text-center">
                <p className="text-white text-lg font-bold">{experience.duration}</p>
                <p className="text-white/50 text-xs">Durée</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 text-center">
                <p className="text-white text-lg font-bold">{experience.groupSize}</p>
                <p className="text-white/50 text-xs">Groupe</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 text-center">
                <p className="text-orange-400 text-lg font-bold">
                  {experience.price}{experience.currency}
                </p>
                <p className="text-white/50 text-xs">/ pers.</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
