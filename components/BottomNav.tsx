'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Compass, Heart, User } from 'lucide-react';

interface BottomNavProps {
  matchCount?: number;
}

export default function BottomNav({ matchCount = 0 }: BottomNavProps) {
  const pathname = usePathname();

  const tabs = [
    { href: '/', icon: Compass, label: 'Découvrir' },
    { href: '/matches', icon: Heart, label: 'Matchs', badge: matchCount },
    { href: '/profile', icon: User, label: 'Profil' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white border-t border-gray-100 shadow-lg z-50">
      <div className="flex items-center justify-around py-2 pb-safe">
        {tabs.map(({ href, icon: Icon, label, badge }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-1 px-6 py-2 relative"
            >
              <div className="relative">
                <Icon
                  size={24}
                  className={active ? 'text-orange-500' : 'text-gray-400'}
                  strokeWidth={active ? 2.5 : 1.8}
                />
                {badge != null && badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 flex items-center justify-center px-1">
                    {badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-medium ${
                  active ? 'text-orange-500' : 'text-gray-400'
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
