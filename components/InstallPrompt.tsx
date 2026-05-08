'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Share, Plus } from 'lucide-react';

type Platform = 'android' | 'ios' | null;

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function InstallPrompt() {
  const [platform, setPlatform] = useState<Platform>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [showIOSHint, setShowIOSHint] = useState(false);

  useEffect(() => {
    // Already running as installed PWA
    if (window.matchMedia('(display-mode: standalone)').matches) return;
    if (localStorage.getItem('wm_install_dismissed')) return;

    const ua = navigator.userAgent;
    const isIOS = /iphone|ipad|ipod/i.test(ua) && !(ua.includes('CriOS') || ua.includes('FxiOS'));
    const isAndroid = /android/i.test(ua);

    if (isIOS) {
      setPlatform('ios');
      setTimeout(() => setVisible(true), 2500);
      return;
    }

    if (isAndroid) {
      const handler = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e as BeforeInstallPromptEvent);
        setPlatform('android');
        setTimeout(() => setVisible(true), 2500);
      };
      window.addEventListener('beforeinstallprompt', handler);
      return () => window.removeEventListener('beforeinstallprompt', handler);
    }
  }, []);

  function dismiss() {
    localStorage.setItem('wm_install_dismissed', '1');
    setVisible(false);
    setShowIOSHint(false);
  }

  async function handleAndroidInstall() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      localStorage.setItem('wm_install_dismissed', '1');
    }
    setVisible(false);
    setDeferredPrompt(null);
  }

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            className="fixed bottom-24 left-4 right-4 max-w-sm mx-auto z-[90]"
          >
            <div className="bg-white rounded-3xl shadow-2xl shadow-black/20 border border-gray-100 overflow-hidden">
              <div className="flex items-center gap-4 p-4">
                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center shrink-0 shadow-lg shadow-orange-200">
                  <span className="text-white text-2xl font-black">W</span>
                </div>

                {/* Text */}
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 font-bold text-sm leading-tight">
                    Ajouter à l'écran d'accueil
                  </p>
                  <p className="text-gray-400 text-xs mt-0.5">
                    Accès rapide, expérience app native
                  </p>
                </div>

                {/* Dismiss */}
                <button
                  onClick={dismiss}
                  className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0"
                >
                  <X size={14} className="text-gray-500" />
                </button>
              </div>

              {/* Action */}
              <div className="px-4 pb-4">
                {platform === 'android' && (
                  <button
                    onClick={handleAndroidInstall}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
                  >
                    <Plus size={16} />
                    Installer l'application
                  </button>
                )}

                {platform === 'ios' && !showIOSHint && (
                  <button
                    onClick={() => setShowIOSHint(true)}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-rose-500 text-white text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-200"
                  >
                    <Share size={16} />
                    Voir comment faire
                  </button>
                )}

                {platform === 'ios' && showIOSHint && (
                  <div className="bg-orange-50 border border-orange-100 rounded-2xl p-3 flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-white text-xs font-bold">1</span>
                      </div>
                      <p className="text-gray-700 text-sm">
                        Appuie sur <Share size={14} className="inline text-blue-500 -mt-0.5" /> dans la barre Safari
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-white text-xs font-bold">2</span>
                      </div>
                      <p className="text-gray-700 text-sm">
                        Sélectionne <strong>"Sur l'écran d'accueil"</strong>
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-orange-500 rounded-xl flex items-center justify-center shrink-0">
                        <span className="text-white text-xs font-bold">3</span>
                      </div>
                      <p className="text-gray-700 text-sm">
                        Appuie sur <strong>"Ajouter"</strong> en haut à droite
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
