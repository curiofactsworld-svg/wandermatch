'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ChevronLeft, ChevronRight, Users, Clock,
  MessageSquare, Check, Star, Calendar, Plane,
  CreditCard, Home, Search,
} from 'lucide-react';
import type { Host } from '@/lib/types';

interface BookingModalProps {
  isOpen: boolean;
  experience?: unknown;
  host: Host | null;
  onClose: () => void;
}

type Step = 'date' | 'options' | 'flights' | 'payment' | 'confirmed';
type Tab = 'stay' | 'flights';

const MONTHS_FR = [
  'Janvier','Février','Mars','Avril','Mai','Juin',
  'Juillet','Août','Septembre','Octobre','Novembre','Décembre',
];
const DAYS_FR = ['Lu','Ma','Me','Je','Ve','Sa','Di'];

function getFakeAvailability(year: number, month: number): Record<number, 'available' | 'popular' | 'last' | 'full'> {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const result: Record<number, 'available' | 'popular' | 'last' | 'full'> = {};
  for (let d = 1; d <= daysInMonth; d++) {
    const dow = new Date(year, month, d).getDay();
    if (d % 13 === 0) result[d] = 'full';
    else if (dow === 0 || dow === 6) result[d] = 'popular';
    else if (d % 7 === 0) result[d] = 'last';
    else result[d] = 'available';
  }
  return result;
}

const TIME_SLOTS = [
  { id: 's1', label: '14h00 – 15h00', period: 'Après-midi', spots: 4 },
  { id: 's2', label: '15h00 – 16h00', period: 'Après-midi', spots: 2 },
  { id: 's3', label: '17h00 – 18h00', period: 'Soirée', spots: 6 },
  { id: 's4', label: '19h00 – 20h00', period: 'Soirée', spots: 1 },
];

const FAKE_FLIGHTS = [
  { id: 'f1', airline: 'Air France', depart: '08h15', arrive: '14h30', duration: '6h15', price: 348, stops: 0, logo: '🇫🇷' },
  { id: 'f2', airline: 'Turkish Airlines', depart: '10h50', arrive: '19h15', duration: '8h25', price: 219, stops: 1, logo: '🇹🇷' },
  { id: 'f3', airline: 'Emirates', depart: '22h40', arrive: '09h55', duration: '11h15', price: 289, stops: 1, logo: '🇦🇪' },
];

const AIRPORTS: Record<string, string> = {
  'Japon': 'KIX – Osaka Kansai',
  'Indonésie': 'DPS – Bali Denpasar',
  'Maroc': 'RAK – Marrakech Menara',
  'Costa Rica': 'SJO – San José',
  'Argentine': 'EZE – Buenos Aires Ezeiza',
  'Vietnam': 'DAD – Đà Nẵng',
};

function CalendarPicker({ onSelect, selected }: { onSelect: (d: Date) => void; selected: Date | null }) {
  const today = useMemo(() => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }, []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const availability = useMemo(() => getFakeAvailability(viewYear, viewMonth), [viewYear, viewMonth]);

  const firstDow = new Date(viewYear, viewMonth, 1).getDay();
  const startOffset = firstDow === 0 ? 6 : firstDow - 1;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = Array.from({ length: startOffset + daysInMonth }, (_, i) => i < startOffset ? null : i - startOffset + 1);

  const isPast = (d: number) => new Date(viewYear, viewMonth, d) < today;
  const isSelected = (d: number) =>
    selected?.getFullYear() === viewYear && selected?.getMonth() === viewMonth && selected?.getDate() === d;

  const statusDot: Record<string, string> = {
    available: 'bg-emerald-500', popular: 'bg-amber-500', last: 'bg-rose-500', full: 'bg-gray-600',
  };

  function prevMonth() { viewMonth === 0 ? (setViewMonth(11), setViewYear(y => y - 1)) : setViewMonth(m => m - 1); }
  function nextMonth() { viewMonth === 11 ? (setViewMonth(0), setViewYear(y => y + 1)) : setViewMonth(m => m + 1); }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
          <ChevronLeft size={18} className="text-gray-300" />
        </button>
        <span className="text-white font-bold">{MONTHS_FR[viewMonth]} {viewYear}</span>
        <button onClick={nextMonth} className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
          <ChevronRight size={18} className="text-gray-300" />
        </button>
      </div>
      <div className="grid grid-cols-7 mb-2">
        {DAYS_FR.map(d => <div key={d} className="text-center text-gray-600 text-xs font-semibold py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const past = isPast(day);
          const avail = availability[day];
          const full = avail === 'full';
          const sel = isSelected(day);
          return (
            <button key={day} disabled={past || full}
              onClick={() => onSelect(new Date(viewYear, viewMonth, day))}
              className={`relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-semibold transition-all
                ${sel ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-110' :
                  past || full ? 'text-gray-700 cursor-not-allowed' :
                  'text-gray-200 hover:bg-gray-800 active:scale-95'}`}>
              {day}
              {!past && !sel && <div className={`absolute bottom-1 w-1 h-1 rounded-full ${statusDot[avail]}`} />}
            </button>
          );
        })}
      </div>
      <div className="flex flex-wrap gap-3 mt-3">
        {[['bg-emerald-500','Disponible'],['bg-amber-500','Populaire'],['bg-rose-500','Dernières places'],['bg-gray-600','Complet']].map(([c,l]) => (
          <div key={l} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${c}`} />
            <span className="text-gray-500 text-xs">{l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function StepIndicator({ step }: { step: Step }) {
  const steps: Step[] = ['date', 'options', 'flights', 'payment'];
  const labels = ['Date', 'Séjour', 'Vols', 'Paiement'];
  const idx = steps.indexOf(step);
  return (
    <div className="flex items-center justify-center gap-1 mb-5">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-1">
          <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold transition-all ${
            i < idx ? 'bg-orange-500/20 text-orange-400' :
            i === idx ? 'bg-orange-500 text-white' : 'bg-gray-800 text-gray-600'
          }`}>
            {i < idx ? <Check size={10} /> : null}
            {labels[i]}
          </div>
          {i < steps.length - 1 && <div className={`w-4 h-0.5 ${i < idx ? 'bg-orange-500' : 'bg-gray-800'}`} />}
        </div>
      ))}
    </div>
  );
}

export default function BookingModal({ isOpen, host, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>('date');
  const [checkIn, setCheckIn] = useState<Date | null>(null);
  const [checkOut, setCheckOut] = useState<Date | null>(null);
  const [pickingCheckout, setPickingCheckout] = useState(false);
  const [guests, setGuests] = useState(2);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [selectedFlight, setSelectedFlight] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [bookingRef] = useState(() => 'WM-' + Math.random().toString(36).slice(2, 7).toUpperCase());

  const nights = checkIn && checkOut
    ? Math.round((checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24))
    : 0;

  const stayPrice = host ? host.accommodation.pricePerNight * Math.max(nights, 1) : 0;
  const commission = Math.round(stayPrice * 0.12);
  const flightPrice = selectedFlight ? (FAKE_FLIGHTS.find(f => f.id === selectedFlight)?.price ?? 0) * guests : 0;
  const total = stayPrice + commission + flightPrice;

  function formatDate(d: Date | null) {
    if (!d) return '—';
    return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  }

  function handleDateSelect(d: Date) {
    if (!pickingCheckout) {
      setCheckIn(d);
      setPickingCheckout(true);
    } else {
      if (checkIn && d <= checkIn) { setCheckIn(d); return; }
      setCheckOut(d);
      setPickingCheckout(false);
    }
  }

  function reset() {
    setStep('date'); setCheckIn(null); setCheckOut(null); setPickingCheckout(false);
    setGuests(2); setSelectedSlot(null); setNote(''); setSelectedFlight(null);
    setCardNumber(''); setCardName(''); setCardExpiry(''); setCardCvc('');
    onClose();
  }

  if (!isOpen || !host) return null;

  const slideV = { enter: { x: 50, opacity: 0 }, center: { x: 0, opacity: 1 }, exit: { x: -50, opacity: 0 } };

  return (
    <motion.div
      initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      className="fixed inset-0 max-w-sm mx-auto z-[80] bg-gray-950 flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4 border-b border-gray-800">
        {step !== 'date' && step !== 'confirmed' ? (
          <button
            onClick={() => {
              const order: Step[] = ['date', 'options', 'flights', 'payment'];
              const i = order.indexOf(step);
              if (i > 0) setStep(order[i - 1]);
            }}
            className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
            <ChevronLeft size={18} className="text-gray-300" />
          </button>
        ) : <div className="w-9" />}
        <div className="flex-1 text-center">
          <div className="flex items-center justify-center gap-2">
            <img src={host.avatar} alt={host.name} className="w-6 h-6 rounded-full object-cover" />
            <p className="text-white font-bold text-sm">Séjour chez {host.name}</p>
          </div>
          <p className="text-gray-500 text-xs">{host.flag} {host.city}, {host.country}</p>
        </div>
        <button onClick={reset} className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
          <X size={16} className="text-gray-400" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        {step !== 'confirmed' && <StepIndicator step={step} />}

        <AnimatePresence mode="wait">

          {/* DATE */}
          {step === 'date' && (
            <motion.div key="date" variants={slideV} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }}>
              <h2 className="text-white text-xl font-black mb-1">
                {!pickingCheckout ? 'Date d\'arrivée' : 'Date de départ'}
              </h2>
              <p className="text-gray-500 text-sm mb-1">
                {checkIn ? `Arrivée : ${formatDate(checkIn)}` : 'Sélectionne ta date d\'arrivée'}
                {checkOut ? ` → Départ : ${formatDate(checkOut)}` : ''}
              </p>
              {checkIn && checkOut && (
                <div className="mb-4 bg-orange-500/10 border border-orange-500/20 rounded-xl px-3 py-2 flex items-center justify-between">
                  <span className="text-orange-300 text-sm font-semibold">{nights} nuit{nights > 1 ? 's' : ''}</span>
                  <span className="text-orange-400 font-black">{stayPrice}€</span>
                </div>
              )}
              <CalendarPicker
                onSelect={handleDateSelect}
                selected={pickingCheckout ? checkOut : checkIn}
              />
            </motion.div>
          )}

          {/* OPTIONS */}
          {step === 'options' && (
            <motion.div key="options" variants={slideV} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="space-y-6">
              <div>
                <h2 className="text-white text-xl font-black mb-1">Détails du séjour</h2>
                <p className="text-gray-500 text-sm">{formatDate(checkIn)} → {formatDate(checkOut)} · {nights} nuit{nights > 1 ? 's' : ''}</p>
              </div>

              {/* Guests */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Voyageurs</p>
                </div>
                <div className="flex items-center gap-5 bg-gray-900 rounded-2xl p-4 border border-gray-800">
                  <button onClick={() => setGuests(g => Math.max(1, g - 1))}
                    className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-white text-xl font-bold disabled:opacity-30"
                    disabled={guests <= 1}>−</button>
                  <div className="flex-1 text-center">
                    <span className="text-white text-3xl font-black">{guests}</span>
                    <p className="text-gray-500 text-xs">{guests === 1 ? 'voyageur' : 'voyageurs'} · max {host.accommodation.maxGuests}</p>
                  </div>
                  <button onClick={() => setGuests(g => Math.min(host.accommodation.maxGuests, g + 1))}
                    className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-white text-xl font-bold disabled:opacity-30"
                    disabled={guests >= host.accommodation.maxGuests}>+</button>
                </div>
              </div>

              {/* Check-in time */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Heure d'arrivée prévue</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map(slot => (
                    <button key={slot.id} onClick={() => setSelectedSlot(slot.id)}
                      className={`flex flex-col items-center px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all ${
                        selectedSlot === slot.id
                          ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                          : 'bg-gray-900 border-gray-800 text-gray-300'
                      }`}>
                      {slot.label}
                      <span className={`text-[10px] mt-0.5 ${selectedSlot === slot.id ? 'text-orange-100' : slot.spots <= 2 ? 'text-rose-400' : 'text-gray-600'}`}>
                        {slot.spots <= 2 ? `${slot.spots} place${slot.spots > 1 ? 's' : ''}` : `Disponible`}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Note */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Message à {host.name} <span className="text-gray-600 font-normal">(optionnel)</span></p>
                </div>
                <textarea value={note} onChange={e => setNote(e.target.value)}
                  placeholder={`Dis à ${host.name} quelque chose sur toi ou ton voyage...`}
                  rows={3}
                  className="w-full bg-gray-900 border border-gray-800 rounded-2xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500/50 resize-none" />
              </div>
            </motion.div>
          )}

          {/* FLIGHTS */}
          {step === 'flights' && (
            <motion.div key="flights" variants={slideV} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="space-y-5">
              <div>
                <h2 className="text-white text-xl font-black mb-1">Rechercher un vol</h2>
                <p className="text-gray-500 text-sm">Paris → {AIRPORTS[host.country] ?? host.city}</p>
              </div>

              {/* Search bar */}
              <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <Plane size={14} className="text-orange-500 shrink-0" />
                  <div className="flex-1">
                    <p className="text-gray-500 text-xs">De</p>
                    <p className="text-white text-sm font-semibold">CDG – Paris Charles de Gaulle</p>
                  </div>
                </div>
                <div className="h-px bg-gray-800" />
                <div className="flex items-center gap-3">
                  <Plane size={14} className="text-orange-500 rotate-90 shrink-0" />
                  <div className="flex-1">
                    <p className="text-gray-500 text-xs">Vers</p>
                    <p className="text-white text-sm font-semibold">{AIRPORTS[host.country] ?? host.city}</p>
                  </div>
                </div>
                <div className="h-px bg-gray-800" />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-gray-500 text-xs">Aller</p>
                    <p className="text-white text-sm font-semibold">{formatDate(checkIn)}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs">Retour</p>
                    <p className="text-white text-sm font-semibold">{formatDate(checkOut)}</p>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="space-y-3">
                <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider">Vols disponibles · {guests} passager{guests > 1 ? 's' : ''}</p>
                {FAKE_FLIGHTS.map(flight => (
                  <button key={flight.id} onClick={() => setSelectedFlight(flight.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition-all ${
                      selectedFlight === flight.id
                        ? 'bg-orange-500/10 border-orange-500/50'
                        : 'bg-gray-900 border-gray-800 hover:border-gray-700'
                    }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{flight.logo}</span>
                        <span className="text-white text-sm font-bold">{flight.airline}</span>
                        {flight.stops === 0 && (
                          <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded-full">Direct</span>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-orange-400 font-black">{flight.price * guests}€</p>
                        <p className="text-gray-600 text-[10px]">{flight.price}€/pers.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-xs">
                      <span>{flight.depart}</span>
                      <div className="flex-1 flex items-center gap-1">
                        <div className="flex-1 h-px bg-gray-700" />
                        <span className="text-[10px]">{flight.duration}</span>
                        {flight.stops > 0 && <span className="text-amber-500 text-[10px]">·{flight.stops} escale</span>}
                        <div className="flex-1 h-px bg-gray-700" />
                      </div>
                      <span>{flight.arrive}</span>
                    </div>
                  </button>
                ))}

                <button
                  onClick={() => setSelectedFlight(null)}
                  className={`w-full py-3 rounded-2xl border text-sm font-semibold transition-all ${
                    !selectedFlight ? 'bg-gray-800 border-gray-700 text-white' : 'border-gray-800 text-gray-600'
                  }`}
                >
                  Je réserve mon vol moi-même
                </button>
              </div>
            </motion.div>
          )}

          {/* PAYMENT */}
          {step === 'payment' && (
            <motion.div key="payment" variants={slideV} initial="enter" animate="center" exit="exit" transition={{ duration: 0.18 }} className="space-y-5">
              <div>
                <h2 className="text-white text-xl font-black mb-1">Paiement sécurisé</h2>
                <p className="text-gray-500 text-sm">Protégé par Stripe · Remboursable 48h avant</p>
              </div>

              {/* Summary */}
              <div className="bg-gray-900 rounded-2xl border border-gray-800 p-4 space-y-2">
                <div className="flex items-center gap-3 pb-3 border-b border-gray-800">
                  <img src={host.accommodation.photos[0] ?? host.avatar} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <div>
                    <p className="text-white text-sm font-bold">{host.name} · {host.city}</p>
                    <p className="text-gray-400 text-xs">{formatDate(checkIn)} → {formatDate(checkOut)} · {guests} pers.</p>
                  </div>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{host.accommodation.pricePerNight}€ × {nights} nuit{nights > 1 ? 's' : ''}</span>
                  <span className="text-white">{stayPrice}€</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Commission WanderMatch (12%)</span>
                  <span className="text-white">{commission}€</span>
                </div>
                {selectedFlight && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Vols ({guests} pers.)</span>
                    <span className="text-white">{flightPrice}€</span>
                  </div>
                )}
                <div className="border-t border-gray-700 pt-2 flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-orange-400 text-xl font-black">{total}€</span>
                </div>
              </div>

              {/* Commission note */}
              <div className="bg-orange-500/10 border border-orange-500/20 rounded-2xl p-3">
                <p className="text-orange-300 text-xs">
                  💛 {host.name} recevra <span className="font-bold">{stayPrice}€</span> directement sur son compte dans les 24h après ton arrivée.
                </p>
              </div>

              {/* Card form */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <CreditCard size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Carte bancaire</p>
                </div>
                <input value={cardNumber} onChange={e => setCardNumber(e.target.value)}
                  placeholder="1234 5678 9012 3456"
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500/50" />
                <input value={cardName} onChange={e => setCardName(e.target.value)}
                  placeholder="Nom sur la carte"
                  className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500/50" />
                <div className="grid grid-cols-2 gap-3">
                  <input value={cardExpiry} onChange={e => setCardExpiry(e.target.value)}
                    placeholder="MM/AA"
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500/50" />
                  <input value={cardCvc} onChange={e => setCardCvc(e.target.value)}
                    placeholder="CVC"
                    className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500/50" />
                </div>
                <p className="text-gray-600 text-xs text-center">🔒 Paiement chiffré SSL · Powered by Stripe</p>
              </div>
            </motion.div>
          )}

          {/* CONFIRMED */}
          {step === 'confirmed' && (
            <motion.div key="confirmed"
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex flex-col items-center text-center py-6 gap-5">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30">
                <Check size={44} className="text-white" strokeWidth={3} />
              </motion.div>

              <div>
                <h2 className="text-white text-2xl font-black">Séjour confirmé !</h2>
                <p className="text-gray-400 text-sm mt-1">{host.name} a été notifié et confirmera sous 24h</p>
              </div>

              <div className="w-full bg-gray-900 rounded-3xl p-5 border border-gray-800 text-left space-y-3">
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 text-xs">Référence</p>
                  <p className="text-orange-500 font-black text-lg tracking-wider">{bookingRef}</p>
                </div>
                <div className="border-t border-gray-800 pt-3 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Home size={13} className="text-orange-500" />
                    <p className="text-gray-300 text-sm">{host.name} · {host.city}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={13} className="text-orange-500" />
                    <p className="text-gray-300 text-sm">{formatDate(checkIn)} → {formatDate(checkOut)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={13} className="text-orange-500" />
                    <p className="text-gray-300 text-sm">{guests} voyageur{guests > 1 ? 's' : ''} · {nights} nuit{nights > 1 ? 's' : ''}</p>
                  </div>
                  {selectedFlight && (
                    <div className="flex items-center gap-2">
                      <Plane size={13} className="text-orange-500" />
                      <p className="text-gray-300 text-sm">Vol {FAKE_FLIGHTS.find(f => f.id === selectedFlight)?.airline} inclus</p>
                    </div>
                  )}
                </div>
                <div className="border-t border-gray-800 pt-3 flex justify-between">
                  <span className="text-gray-500 text-sm">Total payé</span>
                  <span className="text-orange-400 font-black">{total}€</span>
                </div>
              </div>

              <div className="w-full bg-gray-900/50 rounded-2xl p-4 border border-gray-800">
                <p className="text-gray-500 text-xs">
                  📧 Confirmation envoyée · {host.name} recevra {stayPrice}€ à ton arrivée
                </p>
              </div>

              <button onClick={reset}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30">
                Retour à l'exploration
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer CTA */}
      {step !== 'confirmed' && (
        <div className="px-5 py-5 border-t border-gray-800 bg-gray-950">
          {step === 'date' && (
            <button disabled={!checkIn || !checkOut}
              onClick={() => setStep('options')}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30 disabled:opacity-30 transition-all">
              {checkIn && checkOut
                ? `Continuer · ${nights} nuit${nights > 1 ? 's' : ''} · ${stayPrice}€`
                : !checkIn ? 'Sélectionne ton arrivée' : 'Sélectionne ton départ'}
            </button>
          )}
          {step === 'options' && (
            <button disabled={!selectedSlot}
              onClick={() => setStep('flights')}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30 disabled:opacity-30 transition-all">
              {selectedSlot ? `Vols & paiement →` : 'Sélectionne une heure d\'arrivée'}
            </button>
          )}
          {step === 'flights' && (
            <button onClick={() => setStep('payment')}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30">
              {selectedFlight ? `Continuer avec vol · ${total}€` : 'Continuer sans vol'}
            </button>
          )}
          {step === 'payment' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 text-sm">Total</span>
                <span className="text-white text-xl font-black">{total}€</span>
              </div>
              <button onClick={() => setStep('confirmed')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30">
                <CreditCard size={18} />
                Confirmer et payer {total}€
              </button>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
