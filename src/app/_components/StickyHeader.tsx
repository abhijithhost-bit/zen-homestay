'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, MessageCircle } from 'lucide-react';

export default function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(prev => (prev ? y > 40 : y > 80));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleBookDirectClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;
    const isHome = window.location.pathname === '/';
    if (!isHome) return;
    const targetId = window.innerWidth >= 1024 ? 'booking' : 'booking-section';
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Fixed spacer keeps document flow completely stable — zero layout shift or bounce */}
      <div className="h-[75px] shrink-0" aria-hidden="true" />

      <header
        className="fixed top-0 left-0 right-0 z-50 w-full pointer-events-none"
        style={{
          padding: scrolled ? '10px 16px' : '0px',
          transition: 'padding 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Subtle top fade mask so scrolled content doesn't peek harshly above the floating pill */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10"
          style={{
            height: scrolled ? '52px' : '0px',
            background: 'linear-gradient(to bottom, rgba(248,250,252,0.96) 0%, rgba(248,250,252,0.85) 35%, rgba(248,250,252,0) 100%)',
            opacity: scrolled ? 1 : 0,
            transition: 'opacity 0.3s ease, height 0.3s ease',
          }}
        />

        {/* Ultra-thin accent line */}
        <div
          className="h-[3px] bg-gradient-to-r from-sky-500 via-orange-400 to-sky-500"
          style={{
            height: scrolled ? '0px' : '3px',
            opacity: scrolled ? 0 : 1,
            transition: 'height 0.3s ease, opacity 0.2s ease',
          }}
        />

        <div
          className="pointer-events-auto mx-auto"
          style={{
            background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: scrolled ? '9999px' : '0px',
            boxShadow: scrolled
              ? '0 8px 40px -8px rgba(0,0,0,0.15)'
              : '0 4px 30px -5px rgba(0,0,0,0.08)',
            borderStyle: 'solid',
            borderWidth: '1px',
            borderColor: scrolled
              ? 'rgba(203,213,225,0.75)'
              : 'transparent transparent rgba(203,213,225,0.7) transparent',
            maxWidth: scrolled ? '1160px' : '100%',
            transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div
            className="flex items-center justify-between mx-auto"
            style={{
              maxWidth: '80rem',
              padding: scrolled ? '0 18px' : '0 16px',
              height: scrolled ? '56px' : '72px',
              gap: scrolled ? '10px' : '16px',
              transition: 'height 0.35s cubic-bezier(0.22, 1, 0.36, 1), padding 0.35s cubic-bezier(0.22, 1, 0.36, 1), gap 0.35s ease',
            }}
          >
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink min-w-0">
            <div className="relative shrink-0">
              <Image
                src="/zen-homestay-logo.webp"
                alt="Zen Homestay Logo"
                width={44}
                height={44}
                className="object-contain rounded-xl transition-all duration-500"
                style={scrolled
                  ? { width: '32px', height: '32px', borderRadius: '8px' }
                  : { width: '48px', height: '48px', borderRadius: '14px', boxShadow: '0 4px 12px rgba(14,165,233,0.2)', outline: '3px solid rgb(224,242,254)' }
                }
              />
              {/* Live green dot */}
              <span
                className="absolute -bottom-0.5 -right-0.5 bg-emerald-500 border-2 rounded-full transition-all duration-500"
                style={scrolled
                  ? { width: '8px', height: '8px', borderColor: 'white' }
                  : { width: '10px', height: '10px', borderColor: 'white' }
                }
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span
                className="font-extrabold tracking-tight leading-none transition-all duration-500 truncate"
                style={scrolled ? { color: 'rgb(15,23,42)', fontSize: '15px' } : { color: 'rgb(15,23,42)', fontSize: '19px' }}
              >
                Zen Homestay
              </span>
              <span
                className="font-bold tracking-wider uppercase flex items-center gap-1 truncate transition-all duration-500"
                style={scrolled
                  ? { color: 'rgb(2,132,199)', fontSize: '9px', marginTop: '1px' }
                  : { color: 'rgb(2,132,199)', fontSize: '11px', marginTop: '3px' }
                }
              >
                <span className="truncate">Punnamada Lake · Alleppey, Kerala</span>
              </span>
            </div>
          </Link>

          {/* Centre Nav — desktop only */}
          <nav
            className="hidden lg:flex items-center rounded-full p-1 text-xs font-bold gap-0.5 transition-all duration-500"
            style={scrolled
              ? { background: 'rgba(241,245,249,0.9)', border: '1px solid rgba(203,213,225,0.8)', boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.05)' }
              : { background: 'rgba(241,245,249,0.9)', border: '1px solid rgba(203,213,225,0.8)', boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.05)' }
            }
          >
            {[
              { href: '/#stay', label: 'Rooms' },
              { href: '/#arrival', label: 'Speedboat' },
              { href: '/about', label: 'About' },
              { href: '/blog', label: 'Blog' },
              { href: '/contact', label: 'Contact' },
              { href: '/#faq', label: 'FAQs' },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="px-3.5 py-1.5 rounded-full transition-all duration-200 relative group whitespace-nowrap"
                style={{ color: 'rgb(71,85,105)' }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.background = 'white';
                  (e.currentTarget as HTMLElement).style.color = 'rgb(15,23,42)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.background = 'transparent';
                  (e.currentTarget as HTMLElement).style.color = 'rgb(71,85,105)';
                }}
              >
                {label}
                <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-0 group-hover:w-4 h-[2px] bg-orange-400 rounded-full transition-all duration-200" />
              </Link>
            ))}
            <div
              className="h-3.5 w-px mx-1"
              style={{ background: 'rgb(203,213,225)' }}
            />
            <div
              className="flex items-center gap-1.5 px-3 py-0.5 text-[11px] font-extrabold whitespace-nowrap shrink-0"
              style={{ color: 'rgb(234,88,12)' }}
            >
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
                <span className="relative inline-flex rounded-full w-2 h-2 bg-orange-500" />
              </span>
              Direct Host Rates
            </div>
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* WhatsApp — visible from sm */}
            <a
              href="https://wa.me/917012761588"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full transition-all duration-300 active:scale-95"
              style={{ background: 'rgb(240,253,244)', color: 'rgb(6,78,59)', border: '1px solid rgba(187,247,208,0.8)', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}
            >
              <MessageCircle
                className="w-4 h-4"
                style={{ color: 'rgb(22,163,74)' }}
              />
              <span>WhatsApp</span>
            </a>

            {/* WhatsApp icon-only — mobile */}
            <a
              href="https://wa.me/917012761588"
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full active:scale-95 transition-all"
              style={{ background: 'rgb(240,253,244)', border: '1px solid rgba(187,247,208,0.8)' }}
            >
              <MessageCircle
                className="w-4 h-4"
                style={{ color: 'rgb(22,163,74)' }}
              />
            </a>

            {/* Book Direct */}
            <Link
              href="/#booking-section"
              onClick={handleBookDirectClick}
              className="bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 shadow-md active:scale-95 flex items-center gap-1.5 whitespace-nowrap"
              style={scrolled
                ? { boxShadow: '0 4px 20px rgba(249,115,22,0.4)' }
                : { boxShadow: '0 4px 12px rgba(249,115,22,0.25)' }
              }
            >
              <Calendar className="w-3.5 h-3.5 hidden sm:block" />
              <span>Book Direct</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
    </>
  );
}
