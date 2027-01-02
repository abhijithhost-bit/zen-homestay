import type { Metadata } from 'next';
import Link from 'next/link';
import SiteFooter from '../_components/SiteFooter';
import Image from 'next/image';
import { FileText } from 'lucide-react';
import TermsPolicyContent from '../_components/TermsPolicyContent';

export const metadata: Metadata = {
  title: "Terms & Conditions | Zen Homestay Alleppey",
  description: "Terms, guest eligibility, property rules, cancellation policy, and speedboat transfer details for Zen Homestay on Punnamada Lake, Alleppey.",
  alternates: {
    canonical: "https://zenhomestay.in/terms-and-conditions",
  },
  openGraph: {
    title: "Terms & Conditions | Zen Homestay Alleppey",
    description: "Terms and conditions, guest rules, cancellation policy, and speedboat transfer details for Zen Homestay Alleppey.",
    url: "https://zenhomestay.in/terms-and-conditions",
    siteName: "Zen Homestay Alleppey",
    locale: "en_IN",
    type: "website",
    images: [{
      url: "https://zenhomestay.in/og-zen-homestay.jpg",
      width: 1200,
      height: 630,
      alt: "Zen Homestay Alleppey — Terms & Conditions",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms & Conditions | Zen Homestay Alleppey",
    description: "Terms and conditions, guest rules, cancellation policy, and speedboat transfer details for Zen Homestay Alleppey.",
    images: ["https://zenhomestay.in/og-zen-homestay.jpg"],
  },
};

export default function Terms() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-orange-100 selection:text-orange-900">

      {/* Modern Luxury Glassmorphic Navigation Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.05)] transition-all w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 sm:gap-3 group shrink min-w-0">
            <Image
              src="/zen-homestay-logo.webp"
              alt="Zen Homestay Logo"
              width={44}
              height={44}
              className="object-contain rounded-xl group-hover:scale-105 transition-transform duration-300 shrink-0 ring-2 sm:ring-4 ring-sky-50 shadow-md"
              style={{ width: '44px', height: '44px' }}
            />
            <div className="flex flex-col min-w-0">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="font-extrabold text-sm sm:text-xl tracking-tight text-slate-900 leading-none group-hover:text-sky-600 transition-colors truncate">
                  Zen Homestay
                </span>
              </div>
              <span className="text-[9px] sm:text-[11px] font-bold text-sky-600 tracking-wider uppercase mt-0.5 sm:mt-1 flex items-center gap-1 sm:gap-1.5 truncate">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="truncate">Punnamada Lake · Alleppey</span>
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/"
              className="text-xs font-extrabold text-slate-700 hover:text-orange-600 hover:bg-orange-50 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full transition-all border border-slate-200 shadow-sm active:scale-95 flex items-center gap-1.5"
            >
              ← Back to Listing
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20">

        {/* Header Title */}
        <div className="mb-10 text-center sm:text-left border-b border-slate-200 pb-8">
          <div className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-700 text-xs font-extrabold px-3 py-1 rounded-full border border-sky-100 mb-3">
            <FileText className="w-3.5 h-3.5 text-sky-600" /> Guest Guidelines & Policies
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2 font-medium">
            Please review our stay guidelines, speedboat transfer policies, and check-in details for a seamless backwater escape.
          </p>
        </div>

        {/* Policy Sections */}
        <div className="space-y-8 text-sm sm:text-base text-slate-700 leading-relaxed font-normal">
          <TermsPolicyContent />

          {/* Need Help Card */}
          <div className="bg-linear-to-r from-sky-50 to-orange-50 rounded-3xl p-8 border border-slate-200 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="font-extrabold text-lg text-slate-900">Have questions about our policies?</h2>
              <p className="text-slate-600 text-sm mt-1">Chat directly with host Abhijith on WhatsApp for prompt clarification.</p>
            </div>
            <a
              href="https://wa.me/917012761588"
              target="_blank"
              rel="noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-sm px-6 py-3.5 rounded-2xl transition-all shadow-md shadow-orange-500/20 active:scale-95 shrink-0"
            >
              WhatsApp Us: +91 7012 761 588
            </a>
          </div>

        </div>

      </main>

      {/* Footer */}
      <SiteFooter />

    </div>
  );
}
