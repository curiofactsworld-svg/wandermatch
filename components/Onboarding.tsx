'use client';

import { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
  type PanInfo,
} from 'framer-motion';
import { Check, X, Heart, ArrowRight } from 'lucide-react';
import type { TravelStyle } from '@/lib/types';

const STYLE_CARDS: {
  style: TravelStyle;
  emoji: string;
  label: string;
  tagline: string;
  description: string;
  examples: string[];
  gradient: string;
  accent: string;
}[] = [
  {
    style: 'aventure',
    emoji: '🧗',
    label: 'Aventure',
    tagline: 'Repousse tes limites',
    description: 'Tu vis pour l\'adrénaline. Chaque voyage est un défi à relever.',
    examples: ['Trek Patagonie', 'Surf au Costa Rica', 'Via ferrata Dolomites'],
    gradient: 'from-orange-600 via-red-500 to-rose-600',
    accent: '#f97316',
  },
  {
    style: 'culture',
    emoji: '🏛️',
    label: 'Culture',
    tagline: 'Plonge dans l\'histoire',
    description: 'Tu voyages pour comprendre le monde, ses peuples et ses traditions.',
    examples: ['Temples de Kyoto', 'Médinas du Maroc', 'Musées de Rome'],
    gradient: 'from-violet-600 via-purple-600 to-indigo-700',
    accent: '#7c3aed',
  },
  {
    style: 'gastronomie',
    emoji: '🍽️',
    label: 'Gastronomie',
    tagline: 'Voyage avec tes papilles',
    description: 'Un voyage réussi se mesure à la qualité des repas partagés.',
    examples: ['Cours de cuisine à Hội An', 'Marché de Tokyo', 'Vignes de Toscane'],
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    accent: '#f59e0b',
  },
  {
    style: 'plage',
    emoji: '🏖️',
    label: 'Plage & Mer',
    tagline: 'L\'horizon comme boussole',
    description: 'Le bruit des vagues, le soleil, et un cocktail — le bonheur.',
    examples: ['Îles grecques', 'Bali Seminyak', 'Maldives'],
    gradient: 'from-cyan-500 via-sky-500 to-blue-600',
    accent: '#06b6d4',
  },
  {
    style: 'nature',
    emoji: '🌿',
    label: 'Nature',
    tagline: 'Retour à l\'essentiel',
    description: 'La forêt, la montagne, les étoiles — loin de tout, proche de tout.',
    examples: ['Forêts de Nouvelle-Zélande', 'Islande sauvage', 'Amazon Lodge'],
    gradient: 'from-emerald-500 via-green-600 to-teal-700',
    accent: '#10b981',
  },
  {
    style: 'luxe',
    emoji: '✨',
    label: 'Luxe',
    tagline: 'Le meilleur ou rien',
    description: 'Tu choisis l\'excellence — hôtels iconiques, expériences privées.',
    examples: ['Palazzo à Venise', 'Safari lodge Kenya', 'Ryokan au Japon'],
    gradient: 'from-yellow-500 via-amber-500 to-orange-500',
    accent: '#eab308',
  },
  {
    style: 'backpacker',
    emoji: '🎒',
    label: 'Backpacker',
    tagline: 'Liberté totale',
    description: 'Sac à dos, budget serré, rencontres improbables — c\'est ça la vie.',
    examples: ['Route de la soie', 'Amérique du Sud en bus', 'Eurorail pass'],
    gradient: 'from-slate-600 via-gray-600 to-zinc-700',
    accent: '#64748b',
  },
  {
    style: 'photographie',
    emoji: '📸',
    label: 'Photographie',
    tagline: 'Capture l\'instant parfait',
    description: 'Tu planes tes voyages autour de la lumière, des angles et des moments.',
    examples: ['Lever Sahara', 'Aurores Islande', 'Rue de La Havane'],
    gradient: 'from-fuchsia-600 via-purple-600 to-violet-700',
    accent: '#a855f7',
  },
];

interface OnboardingProps {
  onComplete: (selectedStyles: TravelStyle[]) => void;
}

const SWIPE_THRESHOLD = 100;
const SWIPE_VELOCITY = 400;

function StyleCard({
  card,
  onLike,
  onPass,
  isTop,
  index,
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
      animate(x, 600, { duration: 0.3 });
      setTimeout(onLike, 280);
    } else if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -SWIPE_VELOCITY) {
      animate(x, -600, { duration: 0.3 });
      setTimeout(onPass, 280);
    } else {
      animate(x, 0, { type: 'spring', stiffness: 300, damping: 20 });
    }
  }

  function handleLikeBtn() {
    animate(x, 600, { duration: 0.3 });
    setTimeout(onLike, 280);
  }

  function handlePassBtn() {
    animate(x, -600, { duration: 0.3 });
    setTimeout(onPass, 280);
  }

  const scale = isTop ? 1 : 1 - index * 0.05;
  const yOffset = isTop ? 0 : index * 14;

  return (
    <motion.div
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? rotate : 0,
        opacity: isTop ? cardOpacity : 1,
        scale,
        y: yOffset,
        zIndex: 10 - index,
      }}
      drag={isTop}
      dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
      dragElastic={0.9}
      onDragEnd={handleDragEnd}
      className="absolute inset-0 cursor-grab active:cursor-grabbing"
    >
      <div
        className={`relative w-full h-full rounded-3xl overflow-hidden bg-gradient-to-br ${card.gradient} select-none`}
      >
        {/* Texture overlay */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, white 0, transparent 50%), radial-gradient(circle at 75% 75%, white 0, transparent 50%)',
          }}
        />

        {/* Big emoji */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[120px] opacity-30 select-none"
          >
            {card.emoji}
          </motion.div>
        </div>

        {/* LIKE / NOPE overlays */}
        {isTop && (
          <>
            <motion.div
              style={{ opacity: likeOpacity }}
              className="absolute top-14 left-6 border-4 border-white rounded-2xl px-5 py-2 rotate-[-12deg]"
            >
              <span className="text-white text-3xl font-black tracking-wider">OUI !</span>
            </motion.div>
            <motion.div
              style={{ opacity: nopeOpacity }}
              className="absolute top-14 right-6 border-4 border-white/80 rounded-2xl px-5 py-2 rotate-[12deg]"
            >
              <span className="text-white/80 text-3xl font-black tracking-wider">NOPE</span>
            </motion.div>
          </>
        )}

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="text-5xl mb-3">{card.emoji}</div>
          <h2 className="text-white text-3xl font-black mb-1">{card.label}</h2>
          <p className="text-white/70 text-sm font-medium italic mb-3">"{card.tagline}"</p>
          <p className="text-white/90 text-sm leading-relaxed mb-4">{card.description}</p>

          {/* Examples */}
          <div className="flex flex-wrap gap-2 mb-6">
            {card.examples.map((ex) => (
              <span
                key={ex}
                className="bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-medium px-3 py-1.5 rounded-full"
              >
                {ex}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <motion.button
              onClick={handlePassBtn}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center"
            >
              <X size={28} className="text-white/80" strokeWidth={2.5} />
            </motion.button>

            <p className="text-white/50 text-xs">Swipe ou appuie</p>

            <motion.button
              onClick={handleLikeBtn}
              whileTap={{ scale: 0.9 }}
              className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-xl"
            >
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
  const [liked, setLiked] = useState<TravelStyle[]>([]);
  const [passed, setPassed] = useState<TravelStyle[]>([]);
  const [lastAction, setLastAction] = useState<'like' | 'pass' | null>(null);

  const totalCards = STYLE_CARDS.length;
  const doneCount = liked.length + passed.length;
  const progress = (doneCount / totalCards) * 100;
  const visible = stack.slice(0, 3);

  function handleLike() {
    const top = stack[0];
    if (!top) return;
    setLiked((prev) => [...prev, top.style]);
    setLastAction('like');
    setStack((prev) => prev.slice(1));
    if (stack.length === 1) setTimeout(() => setStep('summary'), 400);
  }

  function handlePass() {
    const top = stack[0];
    if (!top) return;
    setPassed((prev) => [...prev, top.style]);
    setLastAction('pass');
    setStack((prev) => prev.slice(1));
    if (stack.length === 1) setTimeout(() => setStep('summary'), 400);
  }

  function toggleStyle(style: TravelStyle) {
    if (liked.includes(style)) {
      setLiked((prev) => prev.filter((s) => s !== style));
      setPassed((prev) => [...prev, style]);
    } else {
      setPassed((prev) => prev.filter((s) => s !== style));
      setLiked((prev) => [...prev, style]);
    }
  }

  function handleFinish() {
    const finalStyles = liked.length > 0 ? liked : (['aventure', 'culture'] as TravelStyle[]);
    localStorage.setItem('wandermatch_styles', JSON.stringify(finalStyles));
    localStorage.setItem('wandermatch_onboarded', '1');
    onComplete(finalStyles);
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[200] flex flex-col max-w-sm mx-auto bg-gray-950"
    >
      <AnimatePresence mode="wait">
        {/* WELCOME */}
        {step === 'welcome' && (
          <motion.div
            key="welcome"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            className="flex-1 flex flex-col items-center justify-center px-8 text-center"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-7xl mb-8"
            >
              ✈️
            </motion.div>
            <h1 className="text-white text-4xl font-black mb-3">
              Wander<span className="text-orange-500">Match</span>
            </h1>
            <p className="text-gray-400 text-lg mb-2">
              Trouve ton prochain voyage et ton compagnon de route.
            </p>
            <p className="text-gray-500 text-sm mb-12">
              Dis-nous comment tu aimes voyager — swipe les styles qui te ressemblent.
            </p>

            <div className="w-full space-y-3">
              <motion.button
                onClick={() => setStep('swipe')}
                whileTap={{ scale: 0.97 }}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-base font-bold shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2"
              >
                Commencer <ArrowRight size={18} />
              </motion.button>
              <button
                onClick={handleFinish}
                className="w-full py-3 text-gray-500 text-sm"
              >
                Passer cette étape
              </button>
            </div>
          </motion.div>
        )}

        {/* SWIPE */}
        {step === 'swipe' && (
          <motion.div
            key="swipe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 pt-14 pb-4">
              <div className="flex items-center justify-between mb-3">
                <p className="text-gray-400 text-xs font-medium">
                  {doneCount}/{totalCards} styles
                </p>
                <div className="flex items-center gap-1">
                  {liked.length > 0 && (
                    <span className="text-orange-500 text-xs font-semibold">
                      {liked.length} sélectionné{liked.length > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              </div>
              {/* Progress bar */}
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-orange-500 to-rose-500 rounded-full"
                  animate={{ width: `${progress}%` }}
                  transition={{ type: 'spring', stiffness: 200 }}
                />
              </div>
            </div>

            {/* Cards */}
            <div className="flex-1 relative mx-6 mb-4">
              <AnimatePresence>
                {stack.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center"
                  >
                    <span className="text-5xl">🎉</span>
                    <p className="text-white text-lg font-bold">C'est noté !</p>
                    <p className="text-gray-400 text-sm">Calcul de ton profil...</p>
                  </motion.div>
                ) : (
                  [...visible].reverse().map((card, reversedIdx) => {
                    const idx = visible.length - 1 - reversedIdx;
                    return (
                      <StyleCard
                        key={card.style}
                        card={card}
                        onLike={handleLike}
                        onPass={handlePass}
                        isTop={idx === 0}
                        index={idx}
                      />
                    );
                  })
                )}
              </AnimatePresence>
            </div>

            {/* Last action hint */}
            <div className="flex items-center justify-center gap-8 pb-8 text-xs text-gray-600">
              <div className="flex items-center gap-1.5">
                <X size={14} className="text-gray-600" />
                <span>Pas pour moi</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-700" />
              <div className="flex items-center gap-1.5">
                <Heart size={14} className="text-orange-500" />
                <span>C'est moi !</span>
              </div>
            </div>
          </motion.div>
        )}

        {/* SUMMARY */}
        {step === 'summary' && (
          <motion.div
            key="summary"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col px-6 pt-14 pb-8 overflow-y-auto"
          >
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">🌍</div>
              <h2 className="text-white text-2xl font-black mb-1">Ton profil voyageur</h2>
              <p className="text-gray-400 text-sm">
                Ajuste si besoin, puis lance-toi !
              </p>
            </div>

            {/* Liked styles */}
            <div className="mb-6">
              <p className="text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3">
                Tes styles ({liked.length})
              </p>
              <div className="flex flex-wrap gap-2">
                {STYLE_CARDS.map((card) => {
                  const isSelected = liked.includes(card.style);
                  return (
                    <motion.button
                      key={card.style}
                      onClick={() => toggleStyle(card.style)}
                      whileTap={{ scale: 0.95 }}
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border text-sm font-semibold transition-all ${
                        isSelected
                          ? `bg-gradient-to-r ${card.gradient} text-white border-transparent shadow-lg`
                          : 'bg-gray-900 text-gray-500 border-gray-800'
                      }`}
                    >
                      <span>{card.emoji}</span>
                      <span>{card.label}</span>
                      {isSelected && <Check size={14} className="text-white/80" />}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {liked.length === 0 && (
              <div className="bg-gray-900 rounded-2xl p-4 mb-6 border border-gray-800">
                <p className="text-gray-400 text-sm text-center">
                  Sélectionne au moins un style pour affiner tes matchs 👆
                </p>
              </div>
            )}

            {liked.length > 0 && (
              <div className="bg-gray-900 rounded-2xl p-4 mb-6 border border-gray-800">
                <p className="text-gray-300 text-sm">
                  ✨ On va trouver des expériences <span className="text-orange-400 font-semibold">{liked.length > 1 ? `${liked.length} fois` : ''}</span> plus compatibles avec ton profil.
                </p>
              </div>
            )}

            <div className="mt-auto">
              <motion.button
                onClick={handleFinish}
                whileTap={{ scale: 0.97 }}
                disabled={liked.length === 0}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-base font-bold shadow-xl shadow-orange-500/30 flex items-center justify-center gap-2 disabled:opacity-40"
              >
                C'est parti ! <ArrowRight size={18} />
              </motion.button>
              {liked.length === 0 && (
                <button onClick={handleFinish} className="w-full py-3 text-gray-500 text-sm mt-2">
                  Continuer sans sélection
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
