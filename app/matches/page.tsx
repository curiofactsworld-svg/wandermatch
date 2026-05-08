'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Calendar, Send, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import BookingModal from '@/components/BookingModal';
import { initialMatches } from '@/lib/data';
import type { Match } from '@/lib/types';

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "À l'instant";
  if (hours < 24) return `Il y a ${hours}h`;
  const days = Math.floor(hours / 24);
  return `Il y a ${days}j`;
}

function ChatPanel({ match, onClose }: { match: Match; onClose: () => void }) {
  const [msg, setMsg] = useState('');
  const [booking, setBooking] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'them', text: match.lastMessage || 'Salut ! Hâte de voyager ensemble 🌍' },
  ]);

  function send() {
    if (!msg.trim()) return;
    setMessages((prev) => [...prev, { from: 'me', text: msg }]);
    setMsg('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: 'them', text: 'Super idée ! On se retrouve là-bas ? 🎉' },
      ]);
    }, 1200);
  }

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed inset-0 max-w-sm mx-auto bg-white z-50 flex flex-col"
    >
      {/* Chat header */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4 border-b border-gray-100">
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <img
          src={match.traveler.avatar}
          alt={match.traveler.name}
          className="w-10 h-10 rounded-full object-cover border-2 border-orange-200"
        />
        <div className="flex-1">
          <p className="font-bold text-gray-900 text-sm">{match.traveler.name}</p>
          <p className="text-gray-400 text-xs truncate">{match.experience.title}</p>
        </div>
        <div className="flex items-center gap-1 bg-orange-50 px-2 py-1 rounded-full">
          <span className="text-orange-500 text-[10px] font-semibold">● En ligne</span>
        </div>
      </div>

      {/* Experience mini card */}
      <div className="mx-5 mt-4 mb-2 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 flex gap-3 p-3">
        <img
          src={match.experience.image}
          alt={match.experience.title}
          className="w-16 h-16 rounded-xl object-cover"
        />
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 text-xs font-bold truncate">{match.experience.title}</p>
          <p className="text-gray-400 text-xs">{match.experience.flag} {match.experience.location}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={10} className="text-amber-400 fill-amber-400" />
            <span className="text-gray-600 text-xs">{match.experience.rating}</span>
            <span className="text-gray-300 text-xs">•</span>
            <span className="text-orange-500 text-xs font-semibold">
              {match.experience.price}{match.experience.currency}
            </span>
          </div>
        </div>
        <button
          onClick={() => setBooking(true)}
          className="shrink-0 flex items-center gap-1 bg-orange-500 text-white text-xs font-semibold px-3 py-2 rounded-xl"
        >
          <Calendar size={12} />
          Réserver
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 px-5 py-3 overflow-y-auto flex flex-col gap-3">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            {m.from === 'them' && (
              <img
                src={match.traveler.avatar}
                alt=""
                className="w-7 h-7 rounded-full object-cover mr-2 self-end"
              />
            )}
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                m.from === 'me'
                  ? 'bg-gradient-to-br from-orange-500 to-rose-500 text-white rounded-br-sm'
                  : 'bg-gray-100 text-gray-900 rounded-bl-sm'
              }`}
            >
              {m.text}
            </div>
          </div>
        ))}
      </div>

      <BookingModal
        isOpen={booking}
        experience={match.experience}
        onClose={() => setBooking(false)}
      />

      {/* Input */}
      <div className="flex items-center gap-3 px-5 py-4 border-t border-gray-100 pb-8">
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="Écris un message..."
          className="flex-1 bg-gray-100 rounded-2xl px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
        />
        <button
          onClick={send}
          className="w-11 h-11 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200"
        >
          <Send size={16} className="text-white" />
        </button>
      </div>
    </motion.div>
  );
}

export default function MatchesPage() {
  const [matches] = useState<Match[]>(initialMatches);
  const [activeChat, setActiveChat] = useState<Match | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto">
      {/* Header */}
      <header className="px-5 pt-14 pb-6">
        <h1 className="text-2xl font-black text-gray-900">
          Mes <span className="text-orange-500">Matchs</span>
        </h1>
        <p className="text-gray-400 text-xs mt-0.5">{matches.length} voyageurs compatibles</p>
      </header>

      {/* Match cards */}
      <div className="flex-1 px-5 pb-24 flex flex-col gap-3">
        {matches.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 gap-4 text-center">
            <span className="text-5xl">🤝</span>
            <h3 className="text-gray-900 text-lg font-bold">Pas encore de matchs</h3>
            <p className="text-gray-400 text-sm">Continue à swiper pour rencontrer des voyageurs !</p>
            <Link href="/" className="px-6 py-3 bg-orange-500 text-white rounded-2xl font-semibold text-sm">
              Découvrir
            </Link>
          </div>
        ) : (
          matches.map((match, i) => (
            <motion.button
              key={match.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setActiveChat(match)}
              className="w-full bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden text-left"
            >
              <div className="relative h-28">
                <img
                  src={match.experience.image}
                  alt={match.experience.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3">
                  <p className="text-white text-xs font-bold">{match.experience.title}</p>
                  <p className="text-white/70 text-[10px]">
                    {match.experience.flag} {match.experience.location}
                  </p>
                </div>
                <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {match.experience.price}{match.experience.currency}
                </div>
              </div>

              <div className="p-4 flex items-center gap-3">
                <div className="relative">
                  <img
                    src={match.traveler.avatar}
                    alt={match.traveler.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-orange-200"
                  />
                  {match.hasUnread && (
                    <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-orange-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-gray-900 font-bold text-sm">
                      {match.traveler.name}, {match.traveler.age} ans
                    </p>
                    <p className="text-gray-400 text-[10px]">{timeAgo(match.timestamp)}</p>
                  </div>
                  <p
                    className={`text-xs mt-0.5 truncate ${
                      match.hasUnread ? 'text-gray-800 font-medium' : 'text-gray-400'
                    }`}
                  >
                    {match.lastMessage}
                  </p>
                </div>
              </div>
            </motion.button>
          ))
        )}
      </div>

      <BottomNav matchCount={matches.filter((m) => m.hasUnread).length} />

      {activeChat && (
        <ChatPanel match={activeChat} onClose={() => setActiveChat(null)} />
      )}
    </div>
  );
}
