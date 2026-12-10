import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import HomestayPromoCard from '../_components/HomestayPromoCard';
import SiteFooter from '../_components/SiteFooter';
import {
  Anchor,
  Award,
  BedDouble,
  CheckCircle2,
  Clock,
  Coffee,
  Compass,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Waves,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Zen Homestay Alleppey | Meet Host Abhijith on Punnamada Lake',
  description:
    'Meet Abhijith, your host at Zen Homestay on Punnamada Lake, Alleppey. Learn about our family-run waterfront stay, 5-min speedboat arrival, and 0% commission direct booking.',
  keywords: [
    'about zen homestay alleppey',
    'zen homestay host abhijith',
    'family run homestay alleppey',
    'punnamada lake homestay story',
    'safe homestay in alleppey',
    'waterfront homestay alleppey direct booking',
  ],
  authors: [{ name: 'Abhijith — Zen Homestay', url: 'https://zenhomestay.in/about' }],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  alternates: { canonical: 'https://zenhomestay.in/about' },
  openGraph: {
    title: 'About Zen Homestay Alleppey | Meet Host Abhijith',
    description:
      'Discover the story behind Zen Homestay on Punnamada Lake — family hospitality, private 2nd-floor lakefront rooms, complimentary speedboat transfers, and 4.9★ guest reviews.',
    url: 'https://zenhomestay.in/about',
    siteName: 'Zen Homestay Alleppey',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://zenhomestay.in/kerala_backwaters_hero_1786702183985.webp',
        width: 1200,
        height: 630,
        alt: 'Zen Homestay on Punnamada Lake, Alleppey — Hosted by Abhijith',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Zen Homestay Alleppey | Meet Host Abhijith',
    description:
      'Family-run waterfront homestay on Punnamada Lake, Alleppey. Complimentary speedboat pickup, Kerala breakfast & direct host rates.',
    images: ['https://zenhomestay.in/kerala_backwaters_hero_1786702183985.webp'],
  },
};

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://zenhomestay.in/about#page',
      url: 'https://zenhomestay.in/about',
      name: 'About Zen Homestay Alleppey',
      description:
        'Meet Abhijith and learn about Zen Homestay — a family-run waterfront homestay on Punnamada Lake in Alleppey, Kerala.',
      isPartOf: { '@id': 'https://zenhomestay.in/#website' },
      about: { '@id': 'https://zenhomestay.in/#lodging' },
      mainEntity: { '@id': 'https://zenhomestay.in/about#host' },
      inLanguage: 'en-IN',
      breadcrumb: { '@id': 'https://zenhomestay.in/about#breadcrumb' },
    },
    {
      '@type': 'Person',
      '@id': 'https://zenhomestay.in/about#host',
      name: 'Abhijith',
      jobTitle: 'Host & Owner',
      description:
        'Host and owner of Zen Homestay on Punnamada Lake (hosting since September 2026), welcoming travellers in Alleppey with personal speedboat pickups and authentic Kerala hospitality.',
      url: 'https://zenhomestay.in/about#host',
      image: {
        '@type': 'ImageObject',
        url: 'https://zenhomestay.in/abhijith-host.webp',
        width: 819,
        height: 1024,
      },
      worksFor: { '@id': 'https://zenhomestay.in/#lodging' },
      knowsLanguage: ['English', 'Malayalam', 'Tamil', 'Hindi'],
      telephone: '+91-7012-761-588',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://zenhomestay.in/about#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://zenhomestay.in' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://zenhomestay.in/about' },
      ],
    },
  ],
};

const highlights = [
  {
    icon: Anchor,
    iconBox: 'bg-sky-50 text-sky-600',
    title: 'Zero Road Noise, Pure Lakefront',
    description:
      'With no road access on our stretch of Punnamada Lake, every stay begins with a complimentary 5-minute speedboat crossing from the Nehru Trophy Finishing Point.',
  },
  {
    icon: ShieldCheck,
    iconBox: 'bg-emerald-50 text-emerald-600',
    title: 'Warmth With Complete Privacy',
    description:
      'Abhijith and family live downstairs on the ground floor, while guests have the entire private 2nd floor — 2 AC king rooms with attached bathrooms.',
  },
  {
    icon: Coffee,
    iconBox: 'bg-orange-50 text-orange-600',
    title: 'Authentic Kerala Home Cooking',
    description:
      'Every morning starts with complimentary local tea or coffee and freshly prepared Kerala breakfast — hot Appam with stew, Puttu, and fresh tropical fruit.',
  },
  {
    icon: HeartHandshake,
    iconBox: 'bg-amber-50 text-amber-600',
    title: 'Direct Host Rates, 0% Commission',
    description:
      'Booking directly with Abhijith removes the 15–25% platform markups charged by OTAs while giving you faster responses and flexible stay coordination.',
  },
];

const propertyGallery = [
  {
    src: '/kerala_homestay_evening.webp',
    alt: 'Zen Homestay waterfront exterior at dusk along Punnamada Lake, Alleppey',
    caption: 'Our lakeside home across from the Nehru Trophy Finishing Point',
  },
  {
    src: '/kerala_speedboat_transfer.webp',
    alt: 'Private speedboat crossing Punnamada Lake for guest pickup and drop-off',
    caption: 'Complimentary 5-minute speedboat pickup & drop-off',
  },
  {
    src: '/kerala_lakeview_bedroom.webp',
    alt: 'Lake View Premium Room with king bed and direct Punnamada Lake view',
    caption: 'Private 2nd-floor AC lake-view bedrooms',
  },
  {
    src: '/kerala_authentic_breakfast.webp',
    alt: 'Fresh Kerala breakfast served lakeside at Zen Homestay Alleppey',
    caption: 'Fresh home-cooked Kerala breakfast included',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-orange-100 selection:text-orange-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Sticky Header */}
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
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <span className="truncate">Punnamada Lake · Alleppey</span>
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex text-xs font-extrabold text-slate-700 hover:text-sky-700 hover:bg-sky-50 px-4 py-2.5 rounded-full transition-all border border-slate-200 shadow-sm"
            >
              Contact Host
            </Link>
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
        {/* Hero Title */}
        <div className="mb-10 text-center sm:text-left">
          <div className="inline-flex items-center gap-1.5 bg-orange-50 text-orange-700 text-xs font-extrabold px-3 py-1 rounded-full border border-orange-200 shadow-sm mb-3">
            <Award className="w-3.5 h-3.5 text-orange-500" />
            4.9★ Rated · 48 Google Reviews
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            About Zen Homestay — Family Hospitality on Punnamada Lake
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-3 font-medium leading-relaxed">
            Directly across the water from Alleppey&apos;s iconic Nehru Trophy Boat Race Finishing Point, Zen Homestay is our family&apos;s quiet lakeside retreat designed for travellers who want authentic Kerala backwater calm without third-party markups.
          </p>
        </div>

        {/* Meet Your Host Card */}
        <section
          id="host"
          aria-labelledby="meet-host-heading"
          className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-10 scroll-mt-24"
        >
          <div className="flex flex-col md:flex-row gap-6 sm:gap-8 items-center md:items-start">
            <div className="w-40 sm:w-48 shrink-0">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-slate-200 shadow-md bg-slate-100">
                <Image
                  src="/abhijith-host.webp"
                  alt="Abhijith — Host and Owner of Zen Homestay on Punnamada Lake, Alleppey"
                  fill
                  priority
                  sizes="(max-width: 768px) 160px, 192px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3 text-center">
                <p className="font-extrabold text-slate-900 text-sm">Abhijith</p>
                <p className="text-[11px] font-bold text-sky-700 uppercase tracking-wider">
                  Host &amp; Owner
                </p>
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 bg-sky-50 text-sky-700 text-xs font-extrabold px-3 py-1 rounded-full border border-sky-100">
                  <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                  Hosting on Punnamada Lake Since Sep 2026
                </span>
                <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-200">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  Replies in &lt; 5 mins
                </span>
              </div>

              <h2 id="meet-host-heading" className="text-2xl font-extrabold text-slate-900">
                Meet Abhijith, Your Host
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Welcome to our lakeside home. My family and I live on the ground floor of Zen Homestay while our guests enjoy complete privacy across the entire 2nd floor, with two spacious air-conditioned lake-view rooms opening directly onto Punnamada Lake.
              </p>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                From personally meeting you at the Nehru Trophy Finishing Point in our speedboat to helping arrange peaceful sunrise Shikara rides, kayaking, or local Alleppey recommendations, I handle every stay myself — in English and Malayalam (plus basic Tamil and Hindi).
              </p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3 text-center">
                  <span className="text-lg font-black text-slate-900 block">4.9 ★</span>
                  <span className="text-[11px] font-semibold text-slate-500">48 Google Reviews</span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3 text-center">
                  <span className="text-lg font-black text-sky-600 block">5 mins</span>
                  <span className="text-[11px] font-semibold text-slate-500">Speedboat Pickup</span>
                </div>
                <div className="rounded-2xl bg-slate-50 border border-slate-200 px-3 py-3 text-center">
                  <span className="text-lg font-black text-emerald-600 block">0%</span>
                  <span className="text-[11px] font-semibold text-slate-500">OTA Commission</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* What Sets Us Apart */}
        <section className="mb-10">
          <div className="mb-5">
            <span className="text-xs font-extrabold tracking-wider text-sky-700 uppercase bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
              Our Philosophy
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 mt-3">
              Why Guests Love Staying Here
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map(({ icon: Icon, iconBox, title, description }) => (
              <div
                key={title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-11 h-11 rounded-2xl ${iconBox} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-extrabold text-slate-900 text-base mb-1.5">{title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety, Privacy & Property Details */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-10 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                Thoughtfully Designed for Peaceful Stays
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
                Ideal for couples, honeymooners, solo travellers, and small families.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-extrabold px-3 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Safe Family Home
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700">
            <div className="flex items-start gap-3">
              <BedDouble className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">2 Lake View Premium Rooms</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">
                  King beds (extra mattress on request), 24/7 split AC, high-speed Wi-Fi, attached bathrooms with hot water, and a wooden balcony over the water.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Compass className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Opposite Nehru Trophy Finishing Point</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">
                  Watch the iconic snake boat race finishing point and calm backwater life right from the veranda — with 24/7 on-site host assistance when you need it.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Waves className="w-5 h-5 text-sky-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Curated Backwater Experiences</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">
                  Ask Abhijith to arrange morning Shikara canal cruises, kayaking, or scenic lake speedboat rides directly from our waterfront dock.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">Simple Check-in &amp; Pickup</p>
                <p className="text-slate-600 mt-0.5 leading-relaxed">
                  Arrive at Nehru Trophy Finishing Point, Alleppey (688006). Check-in is from 2:00 PM and checkout is 11:00 AM, with complimentary boat transfers both ways.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Visual Snapshots */}
        <section className="mb-10">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">
            Life at Zen Homestay
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {propertyGallery.map((item) => (
              <div
                key={item.src}
                className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
              >
                <div className="relative aspect-[16/10] bg-slate-100">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 440px"
                    className="object-cover"
                  />
                </div>
                <p className="px-4 py-3 text-xs font-semibold text-slate-700 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{item.caption}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Direct Contact CTA Banner */}
        <section className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-lg mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
              Book Direct · Save 20–25%
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              Have a question before booking?
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              Message or call Abhijith directly for live date availability, speedboat arrival timing, or custom backwater plans.
            </p>
          </div>
          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0 w-full sm:w-auto">
            <a
              href="https://wa.me/917012761588"
              target="_blank"
              rel="noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs px-5 py-3.5 rounded-2xl transition-all shadow-md active:scale-95 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              WhatsApp Host
            </a>
            <Link
              href="/contact"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs px-5 py-3.5 rounded-2xl border border-slate-700 transition-all active:scale-95 whitespace-nowrap"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              Contact Page
            </Link>
          </div>
        </section>

        <HomestayPromoCard />
      </main>

      <SiteFooter />
    </div>
  );
}
