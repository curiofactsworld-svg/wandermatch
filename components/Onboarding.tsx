'use client';

import { useState } from 'react';
import {
  motion, AnimatePresence,
  useMotionValue, useTransform, animate, type PanInfo,
} from 'framer-motion';
import { Check, X, Heart, ArrowRight } from 'lucide-react';
import type { PersonalityStyle } from '@/lib/types';

const STYLE_CARDS: {
  style: PersonalityStyle;
  emoji: string;
  label: string;
  tagline: string;
  description: string;
  examples: string[];
  gradient: string;
  accent: string;
}[] = [
  {
    style: 'aventurier',
    emoji: '🧗',
    label: 'Aventurier',
    tagline: 'Repousse tes limites',
    description: 'Tu vis pour l\'adrénaline. Les hôtes qui te correspondent aiment faire sortir les voyageurs de leur zone de confort.',
    examples: ['Hôtes guides de trek', 'Surfeurs', 'Grimpeurs locaux'],
    gradient: 'from-orange-600 via-red-500 to-rose-600',
    accent: '#f97316',
  },
  {
    style: 'calme',
    emoji: '🧘',
    label: 'Zen',
    tagline: 'La lenteur comme voyage',
    description: 'Tu cherches à décompresser, t\'ancrer dans le moment présent, loin du bruit du monde.',
    examples: ['Hôtes méditants', 'Maisons à la campagne', 'Jardins zen'],
    gradient: 'from-teal-500 via-cyan-500 to-sky-600',
    accent: '#0ea5e9',
  },
  {
    style: 'festif',
    emoji: '🎉',
    label: 'Festif',
    tagline: 'La fête comme culture',
    description: 'Tu voyages pour rencontrer des gens, t\'immerger dans la vie nocturne et les célébrations locales.',
    examples: ['Hôtes branchés', 'Quartiers vivants', 'Festivals locaux'],
    gradient: 'from-fuchsia-600 via-pink-600 to-rose-600',
    accent: '#ec4899',
  },
  {
    style: 'culturel',
    emoji: '🏛️',
    label: 'Culturel',
    tagline: 'Plonge dans l\'histoire',
    description: 'Tu veux comprendre les civilisations, les traditions et les savoir-faire transmis de génération en génération.',
    examples: ['Artisans locaux', 'Historiens passionnés', 'Maisons UNESCO'],
    gradient: 'from-violet-600 via-purple-600 to-indigo-700',
    accent: '#7c3aed',
  },
  {
    style: 'foodie',
    emoji: '🍽️',
    label: 'Foodie',
    tagline: 'Le voyage par les saveurs',
    description: 'Un voyage sans bonne nourriture est un voyage raté. Tu cherches des hôtes qui cuisinent et partagent leur gastronomie.',
    examples: ['Chefs amateurs', 'Familles cuisinières', 'Marchés du matin'],
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    accent: '#f59e0b',
  },
  {
    style: 'sportif',
    emoji: '⚡',
    label: 'Sportif',
    tagline: 'Bouge, explore, recommence',
    description: 'Tu es du genre à partir en run au lever du soleil et à revenir avec des anecdotes incroyables.',
    examples: ['Surfeurs', 'Cyclistes', 'Randonneurs locaux'],
    gradient: 'from-lime-500 via-green-500 to-emerald-600',
    accent: '#22c55e',
  },
  {
    style: 'artiste',
    emoji: '🎨',
    label: 'Artiste',
    tagline: 'Crée, observe, ressens',
    description: 'Tu voyages avec un œil d\'artiste. Couleurs, textures, musiques locales — tout t\'inspire.',
    examples: ['Artisans', 'Musiciens', 'Quartiers créatifs'],
    gradient: 'from-yellow-500 via-amber-500 to-orange-500',
    accent: '#eab308',
  },
  {
    style: 'nature',
    emoji: '🌿',
    label: 'Nature',
    tagline: 'Retour à l\'essentiel',
    description: 'Forêts, montagnes, océans — tu as besoin de te reconnecter avec la nature sauvage.',
    examples: ['Hôtes en zone rurale', 'Fermiers', 'Eco-lodges'],
    gradient: 'from-emerald-500 via-green-600 to-teal-700',
    accent: '#10b981',
  },
];

interface OnboardingProps {
  onComplete: (styles: PersonalityStyle[]) => void;
}

const SWIPE_THRESHOLD = 100;
const SWIPE_VELOCITY = 400;

function StyleCard({
  card, onLike, onPass, isTop, index,
}: {
  card: (typeof STYLE_CARDS)[0];
  onLike: () => void;
  onPass: () => void;
  isTop: boolean;
  index: number;
}) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-20, 20]);
  const likeOpacity = useTransform(x, [20, 100], [0, 1]);
  const nopeOpacity = useTransform(x, [-100, -20], [1, 0]);
  const cardOpacity = useTransform(x, [-350, -150, 0, 150, 350], [0, 1, 1, 1, 0]);

  function handleDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > SWIPE_VELOCITY) {
      animate(x, 600, { duration: 0.3 }); setTimeout(onLike, 280);
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -SWIPE_VELOCITY) {
      animate(x, -600, { duration: 0.3 }); setTimeout(onPass, 280);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 20 });
    }
  }

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? cardOpacity : 1,
        scale: isTop ? 1 : 1 - index * 0.05,
        y: isTop ? 0 : index * 14,
        zIndex: 10 - index,
      }}
      drag={isTop}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
    >
      <div className={`relative w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br ${card.gradient} select-none`}>
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 25% 25%, white 0, transparent 50%), radial-gradient(circle at 75% 75%, white 0, transparent 50%)' }} />

        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[120px] opacity-25 select-none"
          >{card.emoji}</motion.div>
        </div>

        {isTop && (
          <>
            <motion.div style={{ opacity: likeOpacity }}
              className="absolute top-14 left-6 border-4 border-white rounded-2xl px-5 py-2 -rotate-12">
              <span className="text-white text-3xl font-black">C'EST MOI</span>
            </motion.div>
            <motion.div style={{ opacity: nopeOpacity }}
              className="absolute top-14 right-6 border-4 border-white/70 rounded-2xl px-5 py-2 rotate-12">
              <span className="text-white/70 text-3xl font-black">PAS MOI</span>
            </motion.div>
          </>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="text-5xl mb-3">{card.emoji}</div>
          <h2 className="text-white text-3xl font-black mb-1">{card.label}</h2>
          <p className="text-white/70 text-sm font-medium italic mb-3">"{card.tagline}"</p>
          <p className="text-white/90 text-sm leading-relaxed mb-4">{card.description}</p>
          <div className="flex flex-wrap gap-2 mb-6">
            {card.examples.map(ex => (
              <span key={ex} className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-medium px-3 py-1.5 rounded-full">{ex}</span>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <motion.button onClick={() => { animate(x, -600, { duration: 0.3 }); setTimeout(onPass, 280); }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center">
              <X size={28} className="text-white/80" strokeWidth={2.5} />
            </motion.button>
            <p className="text-white/40 text-xs">Swipe ou appuie</p>
            <motion.button onClick={() => { animate(x, 600, { duration: 0.3 }); setTimeout(onLike, 280); }}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-xl">
              <Heart size={28} style={{ color: card.accent }} className="fill-current" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState<'welcome' | 'swipe' | 'summary'>('welcome');
  const [stack, setStack] = useState(STYLE_CARDS);
  const [liked, setLiked] = useState<PersonalityStyle[]>([]);
  const [passed, setPassed] = useState<PersonalityStyle[]>([]);

  const totalCards = STYLE_CARDS.length;
  const doneCount = liked.length + passed.length;
  const progress = (doneCount / totalCards) * 100;
  const visible = stack.slice(0, 3);

  function handleLike() {
    const top = stack[0];
    if (!top) return;
    setLiked(prev => [...prev, top.style]);
    setStack(prev => prev.slice(1));
    if (stack.length === 1) setTimeout(() => setStep('summary'), 400);
  }

  function handlePass() {
    const top = stack[0];
    if (!top) return;
    setPassed(prev => [...prev, top.style]);
    setStack(prev => prev.slice(1));
    if (stack.length === 1) setTimeout(() => setStep('summary'), 400);
  }

  function toggleStyle(style: PersonalityStyle) {
    if (liked.includes(style)) {
      setLiked(prev => prev.filter(s => s !== style));
      setPassed(prev => [...prev, style]);
    } else {
      setPassed(prev => prev.filter(s => s !== style));
      setLiked(prev => [...prev, style]);
    }
  }

  function handleFinish() {
    const finalStyles = liked.length > 0 ? liked : (['culturel', 'aventurier'] as PersonalityStyle[]);
    localStorage.setItem('wandermatch_styles', JSON.stringify(finalStyles));
    localStorage.setItem('wandermatch_onboarded', '1');
    onComplete(finalStyles);
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      className="fixed inset-0 z-[200] flex flex-col max-w-sm mx-auto bg-gray-950">
      <AnimatePresence mode="wait">

        {/* WELCOME */}
        {step === 'welcome' && (
          <motion.div key="welcome" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }}
            className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <motion.div animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }} className="text-7xl mb-8">🏠</motion.div>
            <h1 className="text-white text-4xl font-black mb-3">
              Wander<span className="text-orange-500">Match</span>
            </h1>
            <p className="text-gray-300 text-lg mb-2 font-medium">
              Trouve l'hôte local parfait pour toi
            </p>
            <p className="text-gray-500 text-sm mb-3 leading-relaxed">
              Pas un hôtel. Pas un logement. Une <span className="text-orange-400 font-semibold">personne</span> avec qui tu as des affinités, qui t'accueille chez elle et te fait vivre son pays comme un local.
            </p>
            <p className="text-gray-600 text-sm mb-12 italic">
              Swipe pour définir ta personnalité de voyageur →
            </p>
            <div className="w-full space-y-3">
              <motion.button onClick={() => setStep('swipe')} whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-base font-bold shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2">
                Qui suis-je comme voyageur ? <ArrowRight size={18} />
              </motion.button>
              <button onClick={handleFinish} className="w-full py-3 text-gray-600 text-sm">
                Passer cette étape
              </button>
            </div>
          </motion.div>
        )}

        {/* SWIPE */}
        {step === 'swipe' && (
          <motion.div key="swipe" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="flex-1 flex flex-col">
            <div className="px-6 pt-14 pb-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-gray-400 text-xs font-medium">{doneCount}/{totalCards} traits</p>
                {liked.length > 0 && (
                  <span className="text-orange-500 text-xs font-semibold">{liked.length} sélectionné{liked.length > 1 ? 's' : ''}</span>
                )}
              </div>
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full"
                  animate={{ width: `${progress}%` }} transition={{ type: 'spring', stiffness: 200 }} />
              </div>
            </div>

            <div className="flex-1 relative mx-6 mb-4">
              <AnimatePresence>
                {stack.length === 0 ? (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
                    <span className="text-5xl">✨</span>
                    <p className="text-white text-lg font-bold">Profil créé !</p>
                    <p className="text-gray-400 text-sm">Calcul de tes affinités...</p>
                  </motion.div>
                ) : (
                  [...visible].reverse().map((card, reversedIdx) => {
                    const idx = visible.length - 1 - reversedIdx;
                    return <StyleCard key={card.style} card={card} onLike={handleLike} onPass={handlePass} isTop={idx === 0} index={idx} />;
                  })
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center gap-8 pb-8 text-xs text-gray-600">
              <div className="flex items-center gap-1.5"><X size={14} /><span>Pas moi</span></div>
              <div className="w-1 h-1 rounded-full bg-gray-700" />
              <div className="flex items-center gap-1.5"><Heart size={14} className="text-orange-500" /><span>C'est moi !</span></div>
            </div>
          </motion.div>
        )}

        {/* SUMMARY */}
        {step === 'summary' && (
          <motion.div key="summary" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex-1 flex flex-col px-6 pt-14 pb-8 overflow-y-auto">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🌍</div>
              <h2 className="text-white text-2xl font-black mb-1">Ta personnalité de voyageur</h2>
              <p className="text-gray-400 text-sm">On va trouver les hôtes qui te ressemblent</p>
            </div>

            <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">Tes traits ({liked.length})</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {STYLE_CARDS.map(card => {
                const isSelected = liked.includes(card.style);
                return (
                  <motion.button key={card.style} onClick={() => toggleStyle(card.style)} whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all ${
                      isSelected
                        ? `bg-gradient-to-r ${card.gradient} text-white border-transparent shadow-lg`
                        : 'bg-gray-900 text-gray-500 border-gray-800'
                    }`}>
                    <span>{card.emoji}</span>
                    <span>{card.label}</span>
                    {isSelected && <Check size={14} className="text-white/80" />}
                  </motion.button>
                );
              })}
            </div>

            {liked.length > 0 && (
              <div className="bg-gray-900 rounded-2xl p-4 mb-6 border border-gray-800">
                <p className="text-gray-300 text-sm">
                  ✨ On va te matcher avec des hôtes{' '}
                  <span className="text-orange-400 font-semibold">
                    {liked.map(s => STYLE_CARDS.find(c => c.style === s)?.label).join(', ')}
                  </span>
                </p>
              </div>
            )}

            <div className="mt-auto">
              <motion.button onClick={handleFinish} whileTap={{ scale: 0.97 }}
                disabled={liked.length === 0}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-base font-bold shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2 disabled:opacity-40">
                Trouver mes hôtes <ArrowRight size={18} />
              </motion.button>
              {liked.length === 0 && (
                <button onClick={handleFinish} className="w-full py-3 text-gray-600 text-sm mt-2">Continuer sans sélection</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
