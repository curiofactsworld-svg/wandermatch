'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Globe, Edit3, Check, Award, Plane, Star, Shield, ChevronRight } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import { currentUser, personalityEmoji, personalityLabel } from '@/lib/data';
import type { PersonalityStyle } from '@/lib/types';

const ALL_STYLES: PersonalityStyle[] = [
  'aventurier', 'calme', 'festif', 'culturel',
  'foodie', 'sportif', 'artiste', 'nature', 'urbain', 'famille',
];

const recentStays = [
  { host: 'Yuki', city: 'Kyoto', flag: '🇯🇵', rating: 5, year: 2024 },
  { host: 'Carlos', city: 'Santa Teresa', flag: '🇨🇷', rating: 5, year: 2024 },
  { host: 'Amara', city: 'Accra', flag: '🇬🇭', rating: 4.8, year: 2023 },
];

const wishlist = [
  { dest: 'Islande', flag: '🇮🇸', hostStyle: 'Nature' },
  { dest: 'Vietnam', flag: '🇻🇳', hostStyle: 'Foodie' },
  { dest: 'Argentine', flag: '🇦🇷', hostStyle: 'Festif' },
];

export default function ProfilePage() {
  const [styles, setStyles] = useState<PersonalityStyle[]>(currentUser.personalityStyle);
  const [editing, setEditing] = useState(false);

  function toggle(s: PersonalityStyle) {
    if (!editing) return;
    setStyles(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  }

  function save() {
    localStorage.setItem('wandermatch_styles', JSON.stringify(styles));
    setEditing(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto pb-24">
      {/* Hero */}
      <div className="relative">
        <div className="h-44 bg-gradient-to-br from-orange-400 via-rose-500 to-purple-600" />
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 80%, white 0, transparent 50%), radial-gradient(circle at 80% 20%, white 0, transparent 40%)' }} />

        <div className="absolute -bottom-14 left-5 flex items-end gap-3">
          <div className="relative">
            <img src={currentUser.avatar} alt={currentUser.name}
              className="w-24 h-24 rounded-3xl border-4 border-white object-cover shadow-xl" />
            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
              <Shield size={13} className="text-white fill-white" />
            </div>
          </div>
        </div>

        <button
          onClick={() => editing ? save() : setEditing(true)}
          className="absolute bottom-3 right-5 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-3 py-2 rounded-full shadow-sm border border-white"
        >
          {editing ? <Check size={12} className="text-orange-500" /> : <Edit3 size={12} />}
          {editing ? 'Sauvegarder' : 'Modifier'}
        </button>
      </div>

      <div className="pt-20 px-5 space-y-5">
        {/* Name */}
        <div>
          <h2 className="text-gray-900 text-2xl font-black">
            {currentUser.name}, <span className="text-orange-500">{currentUser.age} ans</span>
          </h2>
          <p className="text-gray-400 text-sm mt-0.5">{currentUser.bio}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Plane, label: 'Pays visités', value: currentUser.visitedCount },
            { icon: Award, label: 'Séjours', value: recentStays.length },
            { icon: Globe, label: 'Langues', value: currentUser.languages.length },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-white rounded-2xl p-3 text-center border border-gray-100 shadow-sm">
              <Icon size={18} className="text-orange-500 mx-auto mb-1" />
              <p className="text-gray-900 text-xl font-black">{value}</p>
              <p className="text-gray-400 text-[10px]">{label}</p>
            </div>
          ))}
        </div>

        {/* Languages */}
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={14} className="text-orange-500" />
            <h3 className="text-gray-900 text-sm font-bold">Langues parlées</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentUser.languages.map(l => (
              <span key={l} className="bg-blue-50 border border-blue-100 text-blue-700 text-xs font-medium px-3 py-1.5 rounded-full">{l}</span>
            ))}
          </div>
        </div>

        {/* Personality */}
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-900 text-sm font-bold">Ma personnalité de voyageur</h3>
            {editing && <span className="text-orange-500 text-[10px] font-medium">Tap pour modifier</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {ALL_STYLES.map(s => {
              const active = styles.includes(s);
              return (
                <motion.button key={s} onClick={() => toggle(s)} whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border transition-all ${
                    active
                      ? 'bg-orange-500 text-white border-orange-500 shadow-sm shadow-orange-200'
                      : editing
                      ? 'bg-gray-50 text-gray-400 border-dashed border-gray-200'
                      : 'bg-gray-100 text-gray-400 border-gray-100'
                  }`}>
                  <span>{personalityEmoji[s]}</span>
                  <span>{personalityLabel[s]}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Recent stays */}
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">🏠</span>
            <h3 className="text-gray-900 text-sm font-bold">Séjours récents</h3>
          </div>
          <div className="space-y-2">
            {recentStays.map(stay => (
              <div key={stay.city} className="flex items-center gap-3 bg-gray-50 rounded-2xl px-3 py-2.5">
                <span className="text-xl">{stay.flag}</span>
                <div className="flex-1">
                  <p className="text-gray-900 text-xs font-semibold">Chez {stay.host} · {stay.city}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star size={10} className="text-amber-400 fill-amber-400" />
                    <span className="text-gray-500 text-[10px]">{stay.rating} · {stay.year}</span>
                  </div>
                </div>
                <ChevronRight size={14} className="text-gray-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Wishlist */}
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">🌟</span>
            <h3 className="text-gray-900 text-sm font-bold">Hôtes recherchés</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {wishlist.map(w => (
              <div key={w.dest}
                className="shrink-0 flex flex-col items-center gap-1.5 bg-gradient-to-br from-orange-50 to-rose-50 border border-orange-100 rounded-2xl px-5 py-4">
                <span className="text-3xl">{w.flag}</span>
                <span className="text-gray-800 text-xs font-bold">{w.dest}</span>
                <span className="text-orange-500 text-[10px]">{w.hostStyle}</span>
              </div>
            ))}
            <button className="shrink-0 flex flex-col items-center justify-center gap-1.5 bg-gray-50 border border-dashed border-gray-200 rounded-2xl px-5 py-4">
              <span className="text-2xl text-gray-300">+</span>
              <span className="text-gray-400 text-xs">Ajouter</span>
            </button>
          </div>
        </div>
      </div>

      <BottomNav matchCount={2} />
    </div>
  );
}
