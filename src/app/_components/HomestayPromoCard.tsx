import Link from 'next/link';
import Image from 'next/image';
import { Anchor, Coffee, ShieldCheck, Award, MessageCircle, Calendar } from 'lucide-react';
import { PRICING, formatINR } from '@/lib/pricing';

/**
 * HomestayPromoCard — shared component shown on all secondary pages.
 * Lets visitors who arrive on blog posts, SEO pages, or contact learn
 * about Zen Homestay and navigate back to booking or WhatsApp directly.
 */
export default function HomestayPromoCard() {
  return (
    <div className="my-10 rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col sm:flex-row items-center gap-5 p-6 sm:p-8">
        {/* Logo */}
        <div className="shrink-0">
          <Image
            src="/zen-homestay-logo.webp"
            alt="Zen Homestay Logo"
            width={64}
            height={64}
            className="rounded-2xl object-contain shadow-md ring-2 ring-sky-50"
            style={{ width: '64px', height: '64px' }}
          />
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
            <span className="font-extrabold text-lg text-slate-900 leading-tight">
              Zen Homestay
            </span>
            <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-orange-200">
              <Award className="w-3 h-3 text-orange-500" /> Direct Host · 4.9★
            </span>
            <span className="inline-flex items-center text-[10px] font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              From {formatINR(PRICING.room1Night)}/night
            </span>
          </div>
          <p className="text-sm text-slate-600 font-medium leading-relaxed">
            Lakefront homestay directly on Punnamada Lake, Alleppey — complimentary speedboat pickup, direct lake views &amp; authentic Kerala breakfast.
          </p>
          {/* Highlights */}
          <div className="flex flex-wrap gap-2 mt-3 justify-center sm:justify-start">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-sky-700 bg-sky-50 border border-sky-100 px-2.5 py-1 rounded-full">
              <Anchor className="w-3 h-3" /> Free Speedboat
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">
              <ShieldCheck className="w-3 h-3" /> 0% Commission
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2.5 py-1 rounded-full">
              <Coffee className="w-3 h-3" /> Breakfast Included
            </span>
          </div>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-col gap-2 shrink-0 w-full sm:w-auto">
          <a
            href="https://wa.me/917012761588?text=Hi%20Abhijith%2C%20I%20would%20like%20to%20check%20availability%20at%20Zen%20Homestay."
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-5 py-3 rounded-2xl text-xs sm:text-sm transition-all shadow-md hover:-translate-y-0.5 active:scale-95 whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 fill-current" /> WhatsApp Host
          </a>
          <Link
            href="/#booking-section"
            className="lg:hidden inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-2xl text-xs transition-all active:scale-95 whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-sky-400" /> Check Dates
          </Link>
          <Link
            href="/#booking"
            className="hidden lg:inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-2xl text-xs transition-all active:scale-95 whitespace-nowrap"
          >
            <Calendar className="w-3.5 h-3.5 text-sky-400" /> Check Dates
          </Link>
        </div>
      </div>
    </div>
  );
}
