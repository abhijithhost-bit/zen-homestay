import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, MessageCircle } from 'lucide-react';
import SiteFooter from './_components/SiteFooter';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased flex flex-col">
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <Image
              src="/zen-homestay-logo.webp"
              alt="Zen Homestay Logo"
              width={40}
              height={40}
              className="object-contain rounded-xl shadow-md"
              style={{ width: '40px', height: '40px' }}
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 leading-none group-hover:text-sky-600 transition-colors">
                Zen Homestay
              </span>
              <span className="text-[10px] font-bold text-sky-600 uppercase tracking-wider mt-0.5">
                Punnamada Lake · Alleppey
              </span>
            </div>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-lg w-full text-center bg-white border border-slate-200 rounded-3xl p-8 sm:p-12 shadow-sm">
          <span className="inline-block text-xs font-extrabold tracking-widest uppercase text-orange-600 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full mb-4">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8">
            Looks like this backwater channel doesn&apos;t exist. Head back to our Punnamada Lake homestay or explore our Alleppey travel guides.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm px-6 py-3 rounded-2xl transition-all shadow-md"
            >
              <Home className="w-4 h-4" /> Back to Home
            </Link>
            <Link
              href="/blog"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 font-bold text-sm px-6 py-3 rounded-2xl transition-all"
            >
              <BookOpen className="w-4 h-4" /> Travel Blog
            </Link>
          </div>
          <a
            href="https://wa.me/917012761588"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 mt-6 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" /> Need help? Message Abhijith on WhatsApp
          </a>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
