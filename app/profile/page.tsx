'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Globe, Edit3, Check, Award, Plane } from 'lucide-react';
import BottomNav from '@/components/BottomNav';
import { currentUser, styleEmoji, styleLabel } from '@/lib/data';
import type { TravelStyle } from '@/lib/types';

const ALL_STYLES: TravelStyle[] = [
  'aventure', 'culture', 'gastronomie', 'plage', 'nature', 'luxe', 'backpacker', 'photographie',
];

const recentDestinations = [
  { name: 'Tokyo', flag: '🇯🇵', year: 2024 },
  { name: 'Colombie', flag: '🇨🇴', year: 2024 },
  { name: 'Portugal', flag: '🇵🇹', year: 2023 },
  { name: 'Éthiopie', flag: '🇪🇹', year: 2023 },
];

const wishlist = [
  { name: 'Islande', flag: '🇮🇸' },
  { name: 'Vietnam', flag: '🇻🇳' },
  { name: 'Pérou', flag: '🇵🇪' },
];

export default function ProfilePage() {
  const [travelStyle, setTravelStyle] = useState<TravelStyle[]>(currentUser.travelStyle);
  const [editing, setEditing] = useState(false);

  function toggleStyle(style: TravelStyle) {
    if (!editing) return;
    setTravelStyle((prev) =>
      prev.includes(style) ? prev.filter((s) => s !== style) : [...prev, style]
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto pb-24">
      {/* Hero */}
      <div className="relative">
        <div className="h-40 bg-gradient-to-br from-orange-400 via-rose-500 to-purple-600" />
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 20% 80%, white 0, transparent 50%), radial-gradient(circle at 80% 20%, white 0, transparent 40%)',
          }}
        />
        <div className="absolute -bottom-16 left-5 flex items-end gap-4">
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-24 h-24 rounded-3xl border-4 border-white object-cover shadow-xl"
            />
            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center">
              <span className="text-white text-[10px]">✓</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setEditing(!editing)}
          className="absolute bottom-3 right-5 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm text-gray-700 text-xs font-semibold px-3 py-2 rounded-full shadow-sm border border-white"
        >
          {editing ? <Check size={12} className="text-orange-500" /> : <Edit3 size={12} />}
          {editing ? 'Sauvegarder' : 'Modifier'}
        </button>
      </div>

      <div className="pt-20 px-5">
        {/* Name & stats */}
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-gray-900 text-2xl font-black">
              {currentUser.name}, <span className="text-orange-500">{currentUser.age} ans</span>
            </h2>
            <p className="text-gray-400 text-xs mt-0.5">{currentUser.bio}</p>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[
            { icon: Plane, label: 'Pays visités', value: currentUser.visitedCount },
            { icon: Award, label: 'Matchs', value: 14 },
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
        <div className="bg-white rounded-3xl p-4 mb-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Globe size={14} className="text-orange-500" />
            <h3 className="text-gray-900 text-sm font-bold">Langues parlées</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentUser.languages.map((lang) => (
              <span key={lang} className="bg-gray-100 text-gray-600 text-xs font-medium px-3 py-1.5 rounded-full">
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Travel style */}
        <div className="bg-white rounded-3xl p-4 mb-4 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm">✈️</span>
              <h3 className="text-gray-900 text-sm font-bold">Mon style de voyage</h3>
            </div>
            {editing && (
              <span className="text-orange-500 text-[10px] font-medium">Appuyez pour modifier</span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {ALL_STYLES.map((style) => {
              const active = travelStyle.includes(style);
              return (
                <motion.button
                  key={style}
                  onClick={() => toggleStyle(style)}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold border transition-all ${
                    active
                      ? 'bg-orange-500 text-white border-orange-500 shadow-sm shadow-orange-200'
                      : editing
                      ? 'bg-gray-50 text-gray-400 border-gray-200 border-dashed'
                      : 'bg-gray-100 text-gray-400 border-gray-100'
                  }`}
                >
                  <span>{styleEmoji[style]}</span>
                  <span>{styleLabel[style]}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Recent destinations */}
        <div className="bg-white rounded-3xl p-4 mb-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={14} className="text-orange-500" />
            <h3 className="text-gray-900 text-sm font-bold">Voyages récents</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {recentDestinations.map((dest) => (
              <div key={dest.name} className="flex items-center gap-2 bg-gray-50 rounded-2xl px-3 py-2.5">
                <span className="text-xl">{dest.flag}</span>
                <div>
                  <p className="text-gray-900 text-xs font-semibold">{dest.name}</p>
                  <p className="text-gray-400 text-[10px]">{dest.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Wishlist */}
        <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">🌟</span>
            <h3 className="text-gray-900 text-sm font-bold">Liste de rêves</h3>
          </div>
          <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
            {wishlist.map((dest) => (
              <div
                key={dest.name}
                className="shrink-0 flex flex-col items-center gap-1.5 bg-gradient-to-br from-orange-50 to-rose-50 border border-orange-100 rounded-2xl px-5 py-4"
              >
                <span className="text-3xl">{dest.flag}</span>
                <span className="text-gray-700 text-xs font-semibold">{dest.name}</span>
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
