'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ChevronLeft, ChevronRight, Users, Clock,
  MessageSquare, Check, Star, Calendar,
} from 'lucide-react';
import type { Experience } from '@/lib/types';

/* ─── Types ─────────────────────────────────────────── */

interface BookingModalProps {
  isOpen: boolean;
  experience: Experience;
  onClose: () => void;
}

type Step = 'date' | 'options' | 'summary' | 'confirmed';

const MONTHS_FR = [
  'Janvier','Février','Mars','Avril','Mai','Juin',
  'Juillet','Août','Septembre','Octobre','Novembre','Décembre',
];
const DAYS_FR = ['Lu','Ma','Me','Je','Ve','Sa','Di'];

/* ─── Fake availability data ─────────────────────────── */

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
  { id: 'morning-1', label: '08h00', period: 'Matin', spots: 4 },
  { id: 'morning-2', label: '10h00', period: 'Matin', spots: 2 },
  { id: 'afternoon-1', label: '14h00', period: 'Après-midi', spots: 6 },
  { id: 'afternoon-2', label: '16h00', period: 'Après-midi', spots: 1 },
  { id: 'evening-1', label: '18h00', period: 'Soirée', spots: 4 },
];

/* ─── Sub-components ─────────────────────────────────── */

function StepIndicator({ step }: { step: Step }) {
  const steps: Step[] = ['date', 'options', 'summary'];
  const idx = steps.indexOf(step);
  return (
    <div className="flex items-center justify-center gap-2 mb-6">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
            i < idx ? 'bg-orange-500 text-white' :
            i === idx ? 'bg-orange-500 text-white ring-4 ring-orange-500/20' :
            'bg-gray-800 text-gray-500'
          }`}>
            {i < idx ? <Check size={12} /> : i + 1}
          </div>
          {i < steps.length - 1 && (
            <div className={`h-0.5 w-8 rounded-full transition-all ${i < idx ? 'bg-orange-500' : 'bg-gray-800'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

function Calendar_({ onSelect, selected }: { onSelect: (d: Date) => void; selected: Date | null }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const availability = useMemo(() => getFakeAvailability(viewYear, viewMonth), [viewYear, viewMonth]);

  const firstDow = new Date(viewYear, viewMonth, 1).getDay();
  const startOffset = firstDow === 0 ? 6 : firstDow - 1;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells = Array.from({ length: startOffset + daysInMonth }, (_, i) =>
    i < startOffset ? null : i - startOffset + 1
  );

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(y => y - 1); }
    else setViewMonth(m => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(y => y + 1); }
    else setViewMonth(m => m + 1);
  }

  const isPast = (d: number) => new Date(viewYear, viewMonth, d) < today;
  const isSelected = (d: number) =>
    selected?.getFullYear() === viewYear &&
    selected?.getMonth() === viewMonth &&
    selected?.getDate() === d;

  const statusColor: Record<string, string> = {
    available: 'bg-emerald-500',
    popular: 'bg-amber-500',
    last: 'bg-rose-500',
    full: 'bg-gray-700',
  };

  return (
    <div>
      {/* Month nav */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
          <ChevronLeft size={18} className="text-gray-300" />
        </button>
        <span className="text-white font-bold text-base">
          {MONTHS_FR[viewMonth]} {viewYear}
        </span>
        <button onClick={nextMonth} className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center">
          <ChevronRight size={18} className="text-gray-300" />
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS_FR.map(d => (
          <div key={d} className="text-center text-gray-600 text-xs font-semibold py-1">{d}</div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;
          const past = isPast(day);
          const avail = availability[day];
          const full = avail === 'full';
          const sel = isSelected(day);

          return (
            <button
              key={day}
              disabled={past || full}
              onClick={() => onSelect(new Date(viewYear, viewMonth, day))}
              className={`relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-semibold transition-all
                ${sel ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30 scale-110' :
                  past || full ? 'text-gray-700 cursor-not-allowed' :
                  'text-gray-200 hover:bg-gray-800 active:scale-95'}
              `}
            >
              {day}
              {!past && !sel && (
                <div className={`absolute bottom-1 w-1 h-1 rounded-full ${statusColor[avail]}`} />
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 flex-wrap">
        {[
          { color: 'bg-emerald-500', label: 'Disponible' },
          { color: 'bg-amber-500', label: 'Populaire' },
          { color: 'bg-rose-500', label: 'Dernières places' },
          { color: 'bg-gray-700', label: 'Complet' },
        ].map(({ color, label }) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${color}`} />
            <span className="text-gray-500 text-xs">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Main modal ─────────────────────────────────────── */

export default function BookingModal({ isOpen, experience, onClose }: BookingModalProps) {
  const [step, setStep] = useState<Step>('date');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [groupSize, setGroupSize] = useState(2);
  const [note, setNote] = useState('');
  const [bookingRef] = useState(() =>
    'WM-' + Math.random().toString(36).slice(2, 7).toUpperCase()
  );

  const totalPrice = experience.price * groupSize;
  const slotObj = TIME_SLOTS.find(s => s.id === selectedSlot);

  function formatDate(d: Date) {
    return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  }

  function reset() {
    setStep('date');
    setSelectedDate(null);
    setSelectedSlot(null);
    setGroupSize(2);
    setNote('');
    onClose();
  }

  const slideVariants = {
    enter: { x: 60, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: { x: -60, opacity: 0 },
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      className="fixed inset-0 max-w-sm mx-auto z-[80] bg-gray-950 flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-14 pb-4 border-b border-gray-800">
        {step !== 'date' && step !== 'confirmed' ? (
          <button
            onClick={() => setStep(step === 'options' ? 'date' : 'options')}
            className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center"
          >
            <ChevronLeft size={18} className="text-gray-300" />
          </button>
        ) : (
          <div className="w-9" />
        )}
        <div className="flex-1 text-center">
          <p className="text-white font-bold text-sm truncate">{experience.title}</p>
          <p className="text-gray-500 text-xs">{experience.flag} {experience.location}</p>
        </div>
        <button
          onClick={reset}
          className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center"
        >
          <X size={16} className="text-gray-400" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
        {step !== 'confirmed' && <StepIndicator step={step} />}

        <AnimatePresence mode="wait">
          {/* ── STEP 1: DATE ── */}
          {step === 'date' && (
            <motion.div key="date" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }}>
              <h2 className="text-white text-xl font-black mb-1">Choisir une date</h2>
              <p className="text-gray-500 text-sm mb-6">Sélectionne le jour de ton expérience</p>
              <Calendar_ onSelect={setSelectedDate} selected={selectedDate} />
            </motion.div>
          )}

          {/* ── STEP 2: OPTIONS ── */}
          {step === 'options' && (
            <motion.div key="options" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }} className="space-y-6">
              <div>
                <h2 className="text-white text-xl font-black mb-1">Personnalise</h2>
                <p className="text-gray-500 text-sm">
                  {selectedDate && formatDate(selectedDate)}
                </p>
              </div>

              {/* Time slots */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Créneau horaire</p>
                </div>
                <div className="grid grid-cols-1 gap-2">
                  {['Matin', 'Après-midi', 'Soirée'].map(period => {
                    const slots = TIME_SLOTS.filter(s => s.period === period);
                    return (
                      <div key={period}>
                        <p className="text-gray-600 text-xs font-semibold uppercase tracking-wider mb-1.5">{period}</p>
                        <div className="flex gap-2 flex-wrap">
                          {slots.map(slot => (
                            <button
                              key={slot.id}
                              onClick={() => setSelectedSlot(slot.id)}
                              className={`flex flex-col items-center px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all ${
                                selectedSlot === slot.id
                                  ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/20'
                                  : 'bg-gray-900 border-gray-800 text-gray-300 hover:border-gray-600'
                              }`}
                            >
                              {slot.label}
                              <span className={`text-[10px] mt-0.5 ${selectedSlot === slot.id ? 'text-orange-100' : slot.spots <= 2 ? 'text-rose-400' : 'text-gray-600'}`}>
                                {slot.spots <= 2 ? `${slot.spots} place${slot.spots > 1 ? 's' : ''}` : `${slot.spots} places`}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Group size */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Users size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Nombre de voyageurs</p>
                </div>
                <div className="flex items-center gap-5 bg-gray-900 rounded-2xl p-4 border border-gray-800">
                  <button
                    onClick={() => setGroupSize(g => Math.max(1, g - 1))}
                    className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-white text-xl font-bold disabled:opacity-30"
                    disabled={groupSize <= 1}
                  >
                    −
                  </button>
                  <div className="flex-1 text-center">
                    <span className="text-white text-3xl font-black">{groupSize}</span>
                    <p className="text-gray-500 text-xs mt-0.5">
                      {groupSize === 1 ? 'voyageur' : 'voyageurs'}
                    </p>
                  </div>
                  <button
                    onClick={() => setGroupSize(g => Math.min(8, g + 1))}
                    className="w-10 h-10 rounded-xl bg-gray-800 flex items-center justify-center text-white text-xl font-bold disabled:opacity-30"
                    disabled={groupSize >= 8}
                  >
                    +
                  </button>
                </div>
                <p className="text-gray-600 text-xs mt-2 text-center">
                  Max {experience.groupSize} · {groupSize > 1 && groupSize >= 4 ? '🎉 Tarif groupe appliqué' : ''}
                </p>
              </div>

              {/* Note */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare size={14} className="text-orange-500" />
                  <p className="text-white text-sm font-bold">Note pour le guide <span className="text-gray-600 font-normal">(optionnel)</span></p>
                </div>
                <textarea
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder={`Un message pour ${experience.guide.name}...`}
                  rows={3}
                  className="w-full bg-gray-900 border border-gray-800 rounded-2xl px-4 py-3 text-white text-sm placeholder:text-gray-600 outline-none focus:border-orange-500/50 resize-none"
                />
              </div>
            </motion.div>
          )}

          {/* ── STEP 3: SUMMARY ── */}
          {step === 'summary' && (
            <motion.div key="summary" variants={slideVariants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.2 }} className="space-y-4">
              <div>
                <h2 className="text-white text-xl font-black mb-1">Récapitulatif</h2>
                <p className="text-gray-500 text-sm">Vérifie ta réservation avant de confirmer</p>
              </div>

              {/* Experience card */}
              <div className="rounded-3xl overflow-hidden border border-gray-800">
                <div className="relative h-36">
                  <img src={experience.image} alt={experience.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <p className="text-white font-bold">{experience.title}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star size={10} className="text-amber-400 fill-amber-400" />
                      <span className="text-white/70 text-xs">{experience.rating} · {experience.reviewCount} avis</span>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-900 p-4 space-y-3">
                  {[
                    { icon: Calendar, label: 'Date', value: selectedDate ? formatDate(selectedDate) : '' },
                    { icon: Clock, label: 'Heure', value: slotObj?.label ?? '' },
                    { icon: Users, label: 'Voyageurs', value: `${groupSize} personne${groupSize > 1 ? 's' : ''}` },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-800 rounded-xl flex items-center justify-center shrink-0">
                        <Icon size={14} className="text-orange-500" />
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-500 text-xs">{label}</p>
                        <p className="text-white text-sm font-semibold capitalize">{value}</p>
                      </div>
                    </div>
                  ))}

                  {/* Guide */}
                  <div className="flex items-center gap-3 pt-1 border-t border-gray-800">
                    <img src={experience.guide.avatar} alt={experience.guide.name} className="w-8 h-8 rounded-full object-cover border border-gray-700" />
                    <div>
                      <p className="text-gray-500 text-xs">Votre guide</p>
                      <p className="text-white text-sm font-semibold">{experience.guide.name}</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="text-white text-xs font-bold">{experience.guide.rating}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="bg-gray-900 rounded-3xl p-4 border border-gray-800 space-y-2">
                <p className="text-white text-sm font-bold mb-3">Détail du prix</p>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">{experience.price}{experience.currency} × {groupSize} personne{groupSize > 1 ? 's' : ''}</span>
                  <span className="text-white">{totalPrice}{experience.currency}</span>
                </div>
                {groupSize >= 4 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-emerald-400">Réduction groupe (−10%)</span>
                    <span className="text-emerald-400">−{Math.round(totalPrice * 0.1)}{experience.currency}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Frais de service</span>
                  <span className="text-white">{Math.round(totalPrice * 0.05)}{experience.currency}</span>
                </div>
                <div className="border-t border-gray-800 pt-2 flex justify-between">
                  <span className="text-white font-bold">Total</span>
                  <span className="text-orange-500 text-xl font-black">
                    {groupSize >= 4
                      ? Math.round(totalPrice * 0.9 + totalPrice * 0.05)
                      : Math.round(totalPrice + totalPrice * 0.05)
                    }{experience.currency}
                  </span>
                </div>
              </div>

              {note && (
                <div className="bg-gray-900 rounded-2xl p-3 border border-gray-800">
                  <p className="text-gray-500 text-xs mb-1">Votre note</p>
                  <p className="text-gray-300 text-sm">"{note}"</p>
                </div>
              )}
            </motion.div>
          )}

          {/* ── STEP 4: CONFIRMED ── */}
          {step === 'confirmed' && (
            <motion.div
              key="confirmed"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex flex-col items-center text-center py-8 gap-5"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 400 }}
                className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30"
              >
                <Check size={44} className="text-white" strokeWidth={3} />
              </motion.div>

              <div>
                <h2 className="text-white text-2xl font-black">Réservé !</h2>
                <p className="text-gray-400 text-sm mt-1">
                  {experience.guide.name} a été notifié et confirmera sous 24h
                </p>
              </div>

              <div className="w-full bg-gray-900 rounded-3xl p-5 border border-gray-800 text-left space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-gray-500 text-xs">Référence</p>
                  <p className="text-orange-500 font-black text-lg tracking-wider">{bookingRef}</p>
                </div>
                <div className="border-t border-gray-800 pt-3 space-y-2">
                  {selectedDate && (
                    <p className="text-gray-300 text-sm capitalize">{formatDate(selectedDate)}</p>
                  )}
                  <p className="text-gray-300 text-sm">{slotObj?.label} · {groupSize} voyageur{groupSize > 1 ? 's' : ''}</p>
                  <p className="text-gray-300 text-sm">{experience.title}</p>
                </div>
              </div>

              <div className="w-full bg-gray-900/50 rounded-2xl p-4 border border-gray-800">
                <p className="text-gray-500 text-xs">
                  📧 Un email de confirmation a été envoyé avec tous les détails et le lieu de rendez-vous.
                </p>
              </div>

              <button
                onClick={reset}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30"
              >
                Retour à l'exploration
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTA footer */}
      {step !== 'confirmed' && (
        <div className="px-5 py-5 border-t border-gray-800 bg-gray-950">
          {step === 'date' && (
            <button
              disabled={!selectedDate}
              onClick={() => setStep('options')}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30 disabled:opacity-30 disabled:shadow-none transition-all"
            >
              {selectedDate
                ? `Continuer · ${selectedDate.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}`
                : 'Sélectionne une date'}
            </button>
          )}
          {step === 'options' && (
            <button
              disabled={!selectedSlot}
              onClick={() => setStep('summary')}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30 disabled:opacity-30 transition-all"
            >
              {selectedSlot ? `Voir le récapitulatif · ${groupSize} pers.` : 'Choisis un créneau'}
            </button>
          )}
          {step === 'summary' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Total</span>
                <span className="text-white text-xl font-black">
                  {groupSize >= 4
                    ? Math.round(totalPrice * 0.9 + totalPrice * 0.05)
                    : Math.round(totalPrice + totalPrice * 0.05)
                  }{experience.currency}
                </span>
              </div>
              <button
                onClick={() => setStep('confirmed')}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold shadow-lg shadow-orange-500/30"
              >
                Confirmer la réservation
              </button>
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}
