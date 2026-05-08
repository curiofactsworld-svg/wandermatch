'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import type { Experience, TravelerProfile } from '@/lib/types';
import Link from 'next/link';

interface MatchModalProps {
  isOpen: boolean;
  experience: Experience | null;
  traveler: TravelerProfile | null;
  onClose: () => void;
}

export default function MatchModal({
  isOpen,
  experience,
  traveler,
  onClose,
}: MatchModalProps) {
  if (!experience || !traveler) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.8, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="relative w-full max-w-sm bg-gradient-to-b from-gray-900 to-black rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 via-rose-500/10 to-purple-500/20" />

            {/* Particles / decorative */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ y: -20, opacity: 0, x: `${(i * 17) % 100}%` }}
                  animate={{
                    y: ['0%', '110%'],
                    opacity: [0, 1, 0],
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: 2 + (i % 3),
                    delay: i * 0.15,
                    ease: 'easeIn',
                  }}
                  className="absolute text-lg"
                  style={{ left: `${(i * 17) % 100}%` }}
                >
                  {['✈️', '❤️', '🌍', '⭐', '🎉'][i % 5]}
                </motion.div>
              ))}
            </div>

            <div className="relative p-8 text-center">
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
              >
                <X size={16} className="text-white/70" />
              </button>

              {/* Title */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
              >
                <span className="text-5xl">🎉</span>
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-white text-2xl font-black mt-3"
              >
                C'est un match !
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="text-white/60 text-sm mt-1"
              >
                Vous adorez tous les deux cette expérience
              </motion.p>

              {/* Experience image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="relative mt-6 rounded-2xl overflow-hidden h-36"
              >
                <img
                  src={experience.image}
                  alt={experience.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-white font-bold text-sm">{experience.title}</p>
                  <p className="text-white/70 text-xs">
                    {experience.flag} {experience.location}
                  </p>
                </div>
              </motion.div>

              {/* Matched traveler */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-3 mt-5 bg-white/10 rounded-2xl p-4"
              >
                <img
                  src={traveler.avatar}
                  alt={traveler.name}
                  className="w-12 h-12 rounded-full border-2 border-orange-500 object-cover"
                />
                <div className="text-left">
                  <p className="text-white font-bold">
                    {traveler.name}, {traveler.age} ans
                  </p>
                  <p className="text-white/60 text-xs line-clamp-1">{traveler.bio}</p>
                </div>
                <div className="ml-auto text-2xl">✈️</div>
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="flex gap-3 mt-5"
              >
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-2xl border border-white/20 text-white/70 text-sm font-medium"
                >
                  Continuer
                </button>
                <Link
                  href="/matches"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/40"
                >
                  <MessageCircle size={16} />
                  Envoyer un message
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
