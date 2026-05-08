'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Calendar, Send, ArrowLeft, Lock, Unlock, Plane } from 'lucide-react';
import Link from 'next/link';
import BottomNav from '@/components/BottomNav';
import BookingModal from '@/components/BookingModal';
import { initialMatches, MESSAGES_TO_UNLOCK } from '@/lib/data';
import type { Match, Message } from '@/lib/types';

function timeAgo(date: Date): string {
  const diff = Date.now() - date.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  if (hours < 1) return "À l'instant";
  if (hours < 24) return `Il y a ${hours}h`;
  return `Il y a ${Math.floor(hours / 24)}j`;
}

const AUTO_REPLIES = [
  'Super ! J\'ai hâte de te faire découvrir mon quartier 🌟',
  'Bonne idée ! Tu verras, c\'est une expérience unique ici.',
  'Absolument ! On pourra organiser ça ensemble une fois ta date confirmée 😊',
  'Avec plaisir ! C\'est ce que je préfère partager avec mes voyageurs.',
];

function ChatPanel({ match, onClose }: { match: Match; onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>(match.messages);
  const [msg, setMsg] = useState('');
  const [booking, setBooking] = useState(false);

  const myMsgCount = messages.filter(m => m.from === 'me').length;
  const hostMsgCount = messages.filter(m => m.from === 'them').length;
  const exchangeCount = Math.min(myMsgCount, hostMsgCount);
  const unlocked = match.bookingUnlocked || exchangeCount >= MESSAGES_TO_UNLOCK;
  const progressPct = Math.min(100, (exchangeCount / MESSAGES_TO_UNLOCK) * 100);

  function send() {
    if (!msg.trim()) return;
    const newMsg: Message = { id: Date.now().toString(), from: 'me', text: msg, timestamp: new Date() };
    setMessages(prev => [...prev, newMsg]);
    setMsg('');
    setTimeout(() => {
      const reply: Message = {
        id: (Date.now() + 1).toString(),
        from: 'them',
        text: AUTO_REPLIES[messages.length % AUTO_REPLIES.length],
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, reply]);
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
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4 border-b border-gray-100">
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center">
          <ArrowLeft size={20} className="text-gray-700" />
        </button>
        <img src={match.host.avatar} alt={match.host.name}
          className="w-10 h-10 rounded-full object-cover border-2 border-orange-200" />
        <div className="flex-1">
          <div className="flex items-center gap-1.5">
            <p className="font-bold text-gray-900 text-sm">{match.host.name}</p>
            {match.host.isAmbassador && <span className="text-xs">👑</span>}
          </div>
          <p className="text-gray-400 text-xs">{match.host.flag} {match.host.city} · {match.compatibility}% compatible</p>
        </div>
        <div className="flex items-center gap-1 bg-emerald-50 px-2 py-1 rounded-full">
          <span className="text-emerald-600 text-[10px] font-semibold">● En ligne</span>
        </div>
      </div>

      {/* Booking unlock progress */}
      {!unlocked && (
        <div className="mx-4 mt-3 bg-amber-50 border border-amber-100 rounded-2xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <Lock size={14} className="text-amber-600" />
            <p className="text-amber-800 text-xs font-semibold">
              Réservation débloquée après {MESSAGES_TO_UNLOCK} échanges
            </p>
          </div>
          <div className="h-1.5 bg-amber-200 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
              animate={{ width: `${progressPct}%` }}
              transition={{ type: 'spring' }}
            />
          </div>
          <p className="text-amber-600 text-[10px] mt-1">
            {MESSAGES_TO_UNLOCK - exchangeCount} échange{MESSAGES_TO_UNLOCK - exchangeCount > 1 ? 's' : ''} restant{MESSAGES_TO_UNLOCK - exchangeCount > 1 ? 's' : ''} — crée une vraie connexion avec {match.host.name} !
          </p>
        </div>
      )}

      {/* Accommodation mini card */}
      <div className="mx-4 mt-3 rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 flex gap-3 p-3">
        <img src={match.host.accommodation.photos[0] ?? match.host.avatar} alt=""
          className="w-16 h-16 rounded-xl object-cover" />
        <div className="flex-1 min-w-0">
          <p className="text-gray-900 text-xs font-bold truncate">{match.host.name} · {match.host.city}</p>
          <p className="text-gray-400 text-xs mt-0.5">{match.host.accommodation.type.replace('_', ' ')}</p>
          <div className="flex items-center gap-1 mt-1">
            <Star size={10} className="text-amber-400 fill-amber-400" />
            <span className="text-gray-600 text-xs">{match.host.rating}</span>
            <span className="text-gray-300 text-xs">·</span>
            <span className="text-orange-500 text-xs font-semibold">{match.host.accommodation.pricePerNight}€/nuit</span>
          </div>
        </div>
        {unlocked ? (
          <button onClick={() => setBooking(true)}
            className="shrink-0 flex items-center gap-1 bg-orange-500 text-white text-xs font-bold px-3 py-2 rounded-xl">
            <Unlock size={11} />
            Réserver
          </button>
        ) : (
          <div className="shrink-0 flex items-center gap-1 bg-gray-200 text-gray-400 text-xs font-semibold px-3 py-2 rounded-xl">
            <Lock size={11} />
            Bloqué
          </div>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 px-4 py-3 overflow-y-auto flex flex-col gap-3">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            {m.from === 'them' && (
              <img src={match.host.avatar} alt="" className="w-7 h-7 rounded-full object-cover mr-2 self-end shrink-0" />
            )}
            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
              m.from === 'me'
                ? 'bg-gradient-to-br from-orange-500 to-rose-500 text-white rounded-br-sm'
                : 'bg-gray-100 text-gray-900 rounded-bl-sm'
            }`}>
              {m.text}
            </div>
          </div>
        ))}

        {unlocked && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center my-2"
          >
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-full px-4 py-2">
              <Unlock size={12} className="text-emerald-600" />
              <span className="text-emerald-700 text-xs font-semibold">Réservation débloquée ! 🎉</span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="px-4 py-4 border-t border-gray-100 pb-8 space-y-3">
        {unlocked && (
          <button onClick={() => setBooking(true)}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-orange-200">
            <Calendar size={16} />
            Réserver un séjour chez {match.host.name}
            <Plane size={16} />
          </button>
        )}
        <div className="flex items-center gap-3">
          <input
            value={msg}
            onChange={e => setMsg(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && send()}
            placeholder={`Message à ${match.host.name}...`}
            className="flex-1 bg-gray-100 rounded-2xl px-4 py-3 text-sm text-gray-900 outline-none placeholder:text-gray-400"
          />
          <button onClick={send}
            className="w-11 h-11 bg-gradient-to-br from-orange-500 to-rose-500 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-200">
            <Send size={16} className="text-white" />
          </button>
        </div>
      </div>

      <BookingModal isOpen={booking} experience={null} host={match.host} onClose={() => setBooking(false)} />
    </motion.div>
  );
}

export default function MatchesPage() {
  const [matches] = useState<Match[]>(initialMatches);
  const [activeChat, setActiveChat] = useState<Match | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col max-w-sm mx-auto">
      <header className="px-5 pt-14 pb-6">
        <h1 className="text-2xl font-black text-gray-900">
          Mes <span className="text-orange-500">Matchs</span>
        </h1>
        <p className="text-gray-400 text-xs mt-0.5">{matches.length} hôtes compatibles</p>
      </header>

      <div className="flex-1 px-5 pb-24 flex flex-col gap-3">
        {matches.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 gap-4 text-center">
            <span className="text-5xl">🤝</span>
            <h3 className="text-gray-900 text-lg font-bold">Pas encore de matchs</h3>
            <p className="text-gray-400 text-sm">Swipe des hôtes locaux pour commencer !</p>
            <Link href="/" className="px-6 py-3 bg-orange-500 text-white rounded-2xl font-semibold text-sm">
              Découvrir les hôtes
            </Link>
          </div>
        ) : (
          matches.map((match, i) => {
            const myMsgCount = match.messages.filter(m => m.from === 'me').length;
            const hostMsgCount = match.messages.filter(m => m.from === 'them').length;
            const exchangeCount = Math.min(myMsgCount, hostMsgCount);
            const unlocked = match.bookingUnlocked || exchangeCount >= MESSAGES_TO_UNLOCK;

            return (
              <motion.button
                key={match.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                onClick={() => setActiveChat(match)}
                className="w-full bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden text-left"
              >
                <div className="relative h-28">
                  <img src={match.host.accommodation.photos[0] ?? match.host.avatar} alt=""
                    className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white text-xs font-bold">{match.host.city}, {match.host.country}</p>
                    <p className="text-white/70 text-[10px]">{match.host.accommodation.pricePerNight}€/nuit · {match.host.accommodation.type.replace('_', ' ')}</p>
                  </div>
                  <div className="absolute top-3 right-3 flex gap-2">
                    {match.host.isAmbassador && (
                      <span className="bg-gradient-to-r from-amber-500 to-yellow-400 text-white text-[10px] font-black px-2 py-1 rounded-full">👑</span>
                    )}
                    <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                      {match.compatibility}% match
                    </span>
                  </div>
                </div>

                <div className="p-4 flex items-center gap-3">
                  <div className="relative">
                    <img src={match.host.avatar} alt={match.host.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-orange-200" />
                    {match.hasUnread && (
                      <div className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-orange-500 rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-gray-900 font-bold text-sm">{match.host.name}, {match.host.age} ans</p>
                      <p className="text-gray-400 text-[10px]">{timeAgo(match.matchedAt)}</p>
                    </div>
                    <p className={`text-xs mt-0.5 truncate ${match.hasUnread ? 'text-gray-800 font-medium' : 'text-gray-400'}`}>
                      {match.messages.at(-1)?.text ?? 'Commencez à discuter !'}
                    </p>
                  </div>
                  <div className={`shrink-0 flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full ${
                    unlocked ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {unlocked ? <><Unlock size={10} /> Résa OK</> : <><Lock size={10} /> Chat d'abord</>}
                  </div>
                </div>
              </motion.button>
            );
          })
        )}
      </div>

      <BottomNav matchCount={matches.filter(m => m.hasUnread).length} />

      <AnimatePresence>
        {activeChat && <ChatPanel match={activeChat} onClose={() => setActiveChat(null)} />}
      </AnimatePresence>
    </div>
  );
}
