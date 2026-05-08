'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Star, Shield, ChevronLeft, ChevronRight, Home, Clock, Users, Globe, Heart } from 'lucide-react';
import type { Host } from '@/lib/types';
import {
  personalityEmoji, personalityLabel,
  accommodationLabel, accommodationIcon,
} from '@/lib/data';

interface HostDetailProps {
  host: Host;
  compatibility: number;
  onClose: () => void;
  onLike: () => void;
}

export default function HostDetail({ host, compatibility, onClose, onLike }: HostDetailProps) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const photos = host.accommodation.photos;

  const compatColor = compatibility >= 85 ? 'text-emerald-400' : compatibility >= 65 ? 'text-amber-400' : 'text-rose-400';
  const compatBg = compatibility >= 85 ? 'bg-emerald-500/10 border-emerald-500/30' : compatibility >= 65 ? 'bg-amber-500/10 border-amber-500/30' : 'bg-rose-500/10 border-rose-500/30';

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 280, damping: 30 }}
      className="fixed inset-0 max-w-sm mx-auto z-50 bg-white flex flex-col overflow-hidden"
    >
      {/* Photo carousel */}
      <div className="relative h-72 bg-gray-900 shrink-0">
        <img
          src={photos[photoIdx] ?? host.avatar}
          alt={host.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Nav buttons */}
        {photos.length > 1 && (
          <>
            <button onClick={() => setPhotoIdx(i => Math.max(0, i - 1))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 rounded-full flex items-center justify-center">
              <ChevronLeft size={18} className="text-white" />
            </button>
            <button onClick={() => setPhotoIdx(i => Math.min(photos.length - 1, i + 1))}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-black/40 rounded-full flex items-center justify-center">
              <ChevronRight size={18} className="text-white" />
            </button>
            <div className="absolute top-4 left-0 right-0 flex justify-center gap-1.5">
              {photos.map((_, i) => (
                <div key={i} className={`h-1 rounded-full transition-all ${i === photoIdx ? 'w-6 bg-white' : 'w-2 bg-white/40'}`} />
              ))}
            </div>
          </>
        )}

        {/* Close */}
        <button onClick={onClose}
          className="absolute top-12 left-4 w-9 h-9 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center">
          <X size={18} className="text-white" />
        </button>

        {/* Ambassador badge */}
        {host.isAmbassador && (
          <div className="absolute top-12 right-4 flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full px-3 py-1.5">
            <span className="text-xs">👑</span>
            <span className="text-white text-xs font-black">AMBASSADEUR</span>
          </div>
        )}

        {/* Host identity */}
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
          <div className="flex items-center gap-3">
            <img src={host.avatar} alt={host.name}
              className="w-14 h-14 rounded-2xl border-2 border-white object-cover" />
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-white text-xl font-black">{host.name}, {host.age}</h2>
                {host.verified && <Shield size={14} className="text-blue-400 fill-blue-400/20" />}
              </div>
              <p className="text-white/70 text-sm">{host.flag} {host.city}</p>
            </div>
          </div>
          <div className={`flex items-center gap-1.5 border rounded-full px-3 py-1.5 ${compatBg}`}>
            <span className={`text-xs font-bold ${compatColor}`}>{compatibility}% match</span>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto">
        {/* Stats */}
        <div className="grid grid-cols-4 divide-x divide-gray-100 border-b border-gray-100">
          {[
            { icon: Star, label: 'Note', value: host.rating.toString(), sub: `${host.reviewCount} avis` },
            { icon: Users, label: 'Voyageurs', value: host.guestsHosted.toString(), sub: 'accueillis' },
            { icon: Clock, label: 'Réponse', value: host.responseTime, sub: '' },
            { icon: Globe, label: 'Depuis', value: host.memberSince, sub: '' },
          ].map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="flex flex-col items-center py-4 gap-0.5">
              <Icon size={16} className="text-orange-500 mb-1" />
              <p className="text-gray-900 text-sm font-black">{value}</p>
              {sub && <p className="text-gray-400 text-[10px]">{sub}</p>}
              <p className="text-gray-400 text-[10px]">{label}</p>
            </div>
          ))}
        </div>

        <div className="p-5 space-y-6">
          {/* Bio */}
          <div>
            <p className="text-gray-700 text-sm leading-relaxed">{host.bio}</p>
          </div>

          {/* Personality */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-3">Personnalité</h3>
            <div className="flex flex-wrap gap-2">
              {host.personalityStyle.map((s) => (
                <span key={s} className="bg-orange-50 border border-orange-100 text-orange-700 rounded-full px-3 py-1.5 text-xs font-semibold">
                  {personalityEmoji[s]} {personalityLabel[s]}
                </span>
              ))}
            </div>
          </div>

          {/* Accommodation */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-lg">{accommodationIcon[host.accommodation.type]}</span>
              <h3 className="text-gray-900 font-bold text-sm">{accommodationLabel[host.accommodation.type]}</h3>
              <span className="ml-auto text-orange-500 font-black">{host.accommodation.pricePerNight}€ <span className="text-gray-400 font-normal text-xs">/ nuit</span></span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-3">{host.accommodation.description}</p>
            <div className="flex flex-wrap gap-2">
              {host.accommodation.amenities.map((a) => (
                <span key={a} className="bg-gray-100 text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium">✓ {a}</span>
              ))}
            </div>
          </div>

          {/* Local experiences */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-3">Ce que {host.name} va te faire découvrir</h3>
            <div className="space-y-2">
              {host.localExperiences.map((exp) => (
                <div key={exp} className="flex items-center gap-3 bg-gray-50 rounded-2xl px-4 py-3">
                  <span className="text-orange-500">✦</span>
                  <span className="text-gray-700 text-sm">{exp}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="text-gray-900 font-bold text-sm mb-3">Langues parlées</h3>
            <div className="flex flex-wrap gap-2">
              {host.languages.map((l) => (
                <span key={l} className="bg-blue-50 border border-blue-100 text-blue-700 text-xs px-3 py-1.5 rounded-full font-medium">{l}</span>
              ))}
            </div>
          </div>

          {/* Commission note */}
          <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
            <p className="text-orange-800 text-xs leading-relaxed">
              💛 En réservant chez {host.name}, tu soutiens directement un hôte local. WanderMatch prend une commission de 12% sur le séjour pour maintenir la plateforme.
            </p>
          </div>

          <div className="h-4" />
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 py-4 pb-8 border-t border-gray-100 bg-white flex gap-3">
        <button onClick={onClose}
          className="w-14 h-14 rounded-2xl border border-gray-200 flex items-center justify-center shrink-0">
          <X size={20} className="text-gray-400" />
        </button>
        <motion.button
          onClick={onLike}
          whileTap={{ scale: 0.97 }}
          className="flex-1 h-14 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
        >
          <Heart size={18} className="fill-white" />
          Matcher avec {host.name}
        </motion.button>
      </div>
    </motion.div>
  );
}
