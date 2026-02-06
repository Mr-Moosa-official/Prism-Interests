
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Compass, BookOpen, Heart, MessageSquare, User, Sparkles } from 'lucide-react';

const navItems = [
  { label: 'Discover', href: '/', icon: Compass },
  { label: 'Recommendations', href: '/recommendations', icon: Sparkles },
  { label: 'Courses', href: '/courses', icon: BookOpen },
  { label: 'Favorites', href: '/favorites', icon: Heart },
  { label: 'Reviews', href: '/reviews', icon: MessageSquare },
];

export function NavigationBar() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
            <Sparkles size={20} fill="currentColor" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight">Prism Interests</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent",
                pathname === item.href ? "text-accent" : "text-muted-foreground"
              )}
            >
              <item.icon size={16} />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link href="/interests">
            <button className="flex items-center gap-2 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-full text-sm font-medium transition-all hover:shadow-[0_0_15px_rgba(75,0,130,0.5)]">
              <User size={16} />
              Profile
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
