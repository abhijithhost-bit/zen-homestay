import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ShieldCheck, Wifi, Wind, Waves, Coffee,
  Anchor, Sparkles, Droplets,
  Clock, BedDouble, Compass
} from 'lucide-react';
import { BookingProvider } from './_components/BookingProvider';
import BookingWidget from './_components/BookingWidget';
import StickyHeader from './_components/StickyHeader';
import GallerySection from './_components/GallerySection';
import FaqAccordion from './_components/FaqAccordion';
import SiteFooter from './_components/SiteFooter';
import GoogleIcon from './_components/GoogleIcon';
import ReviewsCarousel from './_components/ReviewsCarousel';
import { PRICING, PRICE_RANGE_TEXT, formatINR } from '@/lib/pricing';

export const metadata: Metadata = {
  title: 'Homestay in Alleppey | Zen Homestay – Punnamada Lake',
  description: 'Homestay in Alleppey on Punnamada Lake — direct lake views, free speedboat pickup & authentic Kerala breakfast. Book direct with host Abhijith.',
  keywords: [
    'homestay in alleppey', 'alleppey homestay', 'punnamada lake homestay',
    'waterfront homestay alleppey', 'kerala backwater homestay',
    'nehru trophy boat race homestay', 'speedboat homestay alleppey',
    'zen homestay alleppey', 'lake view rooms alleppey', 'alleppey homestay direct booking',
  ],
  authors: [{ name: 'Abhijith — Zen Homestay', url: 'https://zenhomestay.in' }],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  alternates: { canonical: 'https://zenhomestay.in' },
  openGraph: {
    title: 'Homestay in Alleppey | Zen Homestay on Punnamada Lake',
    description: 'Top-rated homestay in Alleppey — direct Punnamada Lake views, complimentary speedboat pickup & authentic Kerala breakfast. Book direct with host Abhijith. Zero commission.',
    url: 'https://zenhomestay.in',
    siteName: 'Zen Homestay Alleppey',
    locale: 'en_IN',
    type: 'website',
    images: [{
      url: 'https://zenhomestay.in/og-zen-homestay.jpg',
      width: 1200, height: 630,
      alt: 'Zen Homestay – Waterfront Homestay on Punnamada Lake, Alleppey, Kerala',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Homestay in Alleppey | Zen Homestay on Punnamada Lake',
    description: 'Top-rated homestay in Alleppey — direct lake views, speedboat pickup & Kerala breakfast. Book direct with host Abhijith.',
    images: ['https://zenhomestay.in/og-zen-homestay.jpg'],
  },
};

// ─── Static Data ─────────────────────────────────────────────────────────────

const images = [
  { src: '/kerala_sunset_panorama.webp', alt: 'Aerial sunset view of Punnamada Lake Kerala backwaters - Zen Homestay Alleppey', title: 'Panoramic Punnamada Lake at Golden Hour', tag: 'Sunset Views' },
  { src: '/kerala_speedboat_transfer.webp', alt: 'Private speedboat transfer across Punnamada Lake - Zen Homestay Alleppey', title: 'Complimentary Private Speedboat Arrival', tag: 'Boat Transfer' },
  { src: '/kerala_lakeview_bedroom.webp', alt: 'Heritage lake view bedroom with direct Punnamada Lake view - Zen Homestay', title: 'Lake View Premium Heritage Bedroom', tag: 'Bedroom & Suite' },
  { src: '/kerala_authentic_breakfast.webp', alt: 'Authentic Kerala breakfast with Appam, Puttu and filter coffee by the lake', title: 'Fresh Authentic Kerala Lakeside Breakfast', tag: 'Dining & Food' },
  { src: '/kerala_wooden_veranda.webp', alt: 'Wooden veranda balcony overlooking Punnamada Lake - Zen Homestay Alleppey', title: 'Private Wooden Veranda Over the Lake', tag: 'Veranda & Patio' },
  { src: '/kerala_shikara_backwaters.webp', alt: 'Shikara boat ride through Kerala backwater canals at sunrise Alleppey', title: 'Serene Shikara Ride Through the Backwaters', tag: 'Shikara Ride' },
  { src: '/kerala_homestay_evening.webp', alt: 'Zen Homestay Kerala waterfront at dusk with lake reflections Alleppey', title: 'Romantic Evening at the Lakefront Homestay', tag: 'Lakefront Home' },
  { src: '/kerala_couple_lakeside.webp', alt: 'Couple enjoying sunset on wooden dock over Kerala backwaters Alleppey', title: 'Romantic Sunset Moments by the Lake', tag: 'Couples & Romance' },
  { src: '/kerala_homestay_collage.webp', alt: 'Zen Homestay Alleppey – waterfront exterior, floor plan and lake view bedrooms collage', title: 'Zen Homestay — Waterfront Overview & Floor Plan', tag: 'Property Overview' },
];

const faqs = [
  { q: "What makes Zen Homestay the best Alleppey homestay?", a: "Zen Homestay is located on Punnamada Lake — directly across the water from the iconic Nehru Trophy Boat Race Finishing Point, which you can actually see from the homestay. Guests enjoy direct lake views, stunning sunsets over the water, complimentary speedboat pickup AND drop-off, authentic home-cooked Kerala cuisine, and personalized host care from Abhijith — all at direct-host rates with no booking commissions." },
  { q: "How does the complimentary speedboat pickup and drop-off work?", a: `When you arrive in Alleppey, simply head to the Nehru Trophy Boat Race Finishing Point. Host Abhijith greets you there and brings you across Punnamada Lake by private speedboat in about 5 minutes — your complimentary check-in transfer. When you check out, we drop you back to the finishing point by speedboat as well, also complimentary. Please note: the complimentary speedboat is for check-in pickup and check-out drop-off only (one trip each way). If you would like additional trips to town during your stay — for shopping, dining, or sightseeing — these are available at ${formatINR(PRICING.extraBoatTrip)} per trip.` },
  { q: "Can I see the Nehru Trophy Boat Race Finishing Point from the homestay?", a: "Yes! Zen Homestay is situated directly opposite the famous Nehru Trophy Boat Race Finishing Point on the other side of Punnamada Lake. You can see the finishing point from the homestay, and during the boat race season it is a front-row view of all the action from across the water." },
  { q: "What meals are included with the stay?", a: "Every booking includes a freshly prepared, authentic Kerala morning breakfast featuring classic favorites like hot Appam with stew, Puttu, fresh tropical fruits, and freshly brewed local tea or coffee. Morning tea is also included as part of your stay." },
  { q: "What water activities and experiences are available?", a: "We can arrange a range of backwater experiences for you: Shikara rides, kayaking, and speedboat rides — all available at an extra charge. Just let Abhijith know in advance and he will arrange everything for you." },
  { q: "Is this homestay suitable for families or couples?", a: "Zen Homestay is ideal for couples, honeymooners, and small families looking for a peaceful, private lakeside getaway. We maintain a calm, respectful environment for all our guests. We welcome guests who appreciate serenity and natural beauty." },
  { q: "How do I check room availability or reserve a date?", a: "We believe in direct, hassle-free host communication without third-party commission markups. Simply message us on WhatsApp or call host Abhijith directly at +91 7012 761 588 to check your preferred dates and receive instant confirmation." },
];

const reviews = [
  { initials: 'AM', color: '#4285F4', name: 'Arun Menon', time: 'Guest Review', text: "The speedboat ride from the finishing point set the tone immediately. Best alleppey homestay I've ever stayed at — waking up to Punnamada Lake right outside the bedroom window was pure magic!" },
  { initials: 'LT', color: '#EA4335', name: 'Lakshmi Thomas', time: 'Guest Review', text: "Unmatched privacy at this homestay in Alleppey! No roads nearby means total silence and the most serene water views I've experienced. Abhijith was an incredible, attentive host throughout." },
  { initials: 'DV', color: '#34A853', name: 'Divya Varghese', time: 'Guest Review', text: "We searched for the best waterfront homestay in Alleppey and Zen Homestay exceeded every expectation. The Kerala breakfast served by the lakeside was divine — Appam and stew tasted like a dream!" },
  { initials: 'VN', color: '#FBBC05', name: 'Vineeth Nair', time: 'Guest Review', text: "Stayed here for our anniversary and it was phenomenal. This Punnamada Lake homestay is unlike anything else in Alleppey — the direct lake view from bed, the wooden balcony, the morning breeze. Absolutely 5 stars." },
  { initials: 'AJ', color: '#4285F4', name: 'Anju Jacob', time: 'Guest Review', text: "If you're looking for a peaceful Kerala backwater homestay, stop searching — this is it. The speedboat pickup felt like arriving at a private island resort. Abhijith's hospitality is truly world-class." },
  { initials: 'SK', color: '#EA4335', name: 'Siddharth Kumar', time: 'Guest Review', text: "Traveled from Bangalore to experience Kerala's backwaters — this alleppey homestay on Punnamada Lake was the highlight of our entire trip. The authentic food, the silence, the lake... absolutely spectacular." },
];

const StarRow = ({ cls = 'w-4 h-4' }: { cls?: string }) => (
  <>{[1, 2, 3, 4, 5].map(s => (
    <svg key={s} className={cls} viewBox="0 0 20 20" fill="#FBBC05">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  ))}</>
);

// ─── Page (Server Component) ──────────────────────────────────────────────────

export default function Home() {
  return (
    <BookingProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-orange-100 selection:text-orange-900 pb-20 md:pb-0">
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.a
              }
            }))
          }).replace(/</g, '\\u003c')
        }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": ["BedAndBreakfast", "LodgingBusiness"],
                "@id": "https://zenhomestay.in/#lodging",
                "name": "Zen Homestay \u2013 Alleppey Homestay",
                "alternateName": "Zen Homestay Punnamada Lake Alleppey",
                "url": "https://zenhomestay.in",
                "logo": {
                  "@type": "ImageObject",
                  "url": "https://zenhomestay.in/icon-512.png",
                  "width": 512,
                  "height": 512
                },
                "headline": "Best Alleppey Homestay on Punnamada Lake",
                "description": "Zen Homestay is the best Alleppey homestay \u2014 a modern lakefront retreat on Punnamada Lake, situated directly across the water from the famous Nehru Trophy Boat Race Finishing Point. Complimentary speedboat pickup AND drop-off, stunning sunset views, and authentic Kerala home cooking.",
                "image": [
                  "https://zenhomestay.in/kerala_backwaters_hero_1786702183985.webp",
                  "https://zenhomestay.in/kerala_heritage_room_1786702263227.webp",
                  "https://zenhomestay.in/kerala_boat_arrival_1786708991444.webp",
                  "https://zenhomestay.in/kerala_lake_dining_1786708655762.webp",
                  "https://zenhomestay.in/kerala_balcony_view_1786702364116.webp"
                ],
                "telephone": "+91-7012-761-588",
                "email": "hello@zenhomestay.in",
                "priceRange": PRICE_RANGE_TEXT,
                "currenciesAccepted": "INR",
                "paymentAccepted": "Cash, UPI, Bank Transfer",
                "checkinTime": "14:00",
                "checkoutTime": "11:00",
                "numberOfRooms": 2,
                "petsAllowed": false,
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Near Nehru Trophy Boat Race Finishing Point, Punnamada Lake",
                  "addressLocality": "Alleppey",
                  "addressRegion": "Kerala",
                  "postalCode": "688006",
                  "addressCountry": "IN"
                },
                "geo": {
                  "@type": "GeoCoordinates",
                  "latitude": 9.5016131229736,
                  "longitude": 76.35738157806414
                },
                "hasMap": "https://maps.google.com/?q=9.5016131229736,76.35738157806414",
                "amenityFeature": [
                  { "@type": "LocationFeatureSpecification", "name": "Direct Punnamada Lake View", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Views of Nehru Trophy Finishing Point", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Complimentary Speedboat Pickup & Drop-off", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Authentic Kerala Breakfast Included", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Air Conditioning", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Free High-Speed Wi-Fi", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Private Lake-Facing Balcony", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Shikara Rides Available", "value": true },
                  { "@type": "LocationFeatureSpecification", "name": "Kayaking Available", "value": true }
                ],
                "containsPlace": [
                  { "@type": "HotelRoom", "name": "Lake View Bedroom 1", "description": "Modern AC lakefront room with direct panoramic Punnamada Lake views, comfortable king bed, attached bathroom, and lake-facing balcony.", "bed": { "@type": "BedDetails", "numberOfBeds": 1, "typeOfBed": "King Bed" }, "occupancy": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 3 } },
                  { "@type": "HotelRoom", "name": "Lake View Bedroom 2", "description": "Modern AC lakefront room with direct Punnamada Lake views, comfortable king bed, and private attached bathroom with sunset views.", "bed": { "@type": "BedDetails", "numberOfBeds": 1, "typeOfBed": "King Bed" }, "occupancy": { "@type": "QuantitativeValue", "minValue": 1, "maxValue": 3 } }
                ]
              },
              {
                "@type": "WebSite",
                "@id": "https://zenhomestay.in/#website",
                "url": "https://zenhomestay.in",
                "name": "Zen Homestay Alleppey",
                "description": "Official website for Zen Homestay \u2014 secluded waterfront homestay on Punnamada Lake, Alleppey.",
                "publisher": { "@id": "https://zenhomestay.in/#lodging" },
                "inLanguage": "en-IN"
              },
              {
                "@type": "WebPage",
                "@id": "https://zenhomestay.in/#webpage",
                "url": "https://zenhomestay.in",
                "name": "Homestay in Alleppey on Punnamada Lake | Zen Homestay",
                "isPartOf": { "@id": "https://zenhomestay.in/#website" },
                "about": { "@id": "https://zenhomestay.in/#lodging" },
                "description": "Zen Homestay is the best Alleppey homestay \u2014 direct lake views, complimentary speedboat transfer & authentic Kerala breakfast.",
                "inLanguage": "en-IN"
              }
            ]
          }).replace(/</g, '\\u003c')
        }} />

        <StickyHeader />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16 w-full">

          {/* Listing Title Header */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Homestay in Alleppey on Punnamada Lake — Zen Homestay
            </h1>
            <p className="text-sm sm:text-base text-slate-600 font-medium mt-2 leading-relaxed">
              Direct lakefront rooms opposite the Nehru Trophy Finishing Point, with complimentary speedboat transfer and authentic Kerala breakfast.
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-bold">
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 rounded-full">
                ★ 4.9 · 48 Google Reviews
              </span>
              <span className="inline-flex items-center gap-1 bg-sky-50 text-sky-800 border border-sky-200 px-3 py-1 rounded-full">
                <Anchor className="w-3.5 h-3.5 text-sky-600" /> Free Speedboat
              </span>
              <span className="inline-flex items-center gap-1 bg-orange-50 text-orange-800 border border-orange-200 px-3 py-1 rounded-full">
                <Coffee className="w-3.5 h-3.5 text-orange-500" /> Kerala Breakfast
              </span>
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-full">
                From {formatINR(PRICING.room1Night)}/night · 0% Commission
              </span>
            </div>
          </div>

          {/* Gallery (client island) */}
          <GallerySection images={images} />

          {/* Mobile Booking Widget — placed right below gallery for faster conversion */}
          <div id="booking-section" className="lg:hidden mb-8 scroll-mt-24">
            <BookingWidget />
          </div>

          {/* 2-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* LEFT COLUMN */}
            <div className="lg:col-span-2 space-y-8">

              {/* Core Highlights */}
              <div className="space-y-4 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-sky-50 text-sky-600 shrink-0"><Anchor className="w-5 h-5" /></div>
                  <div><p className="font-bold text-slate-900 text-sm sm:text-base">Free Speedboat Pickup &amp; Drop-off</p><p className="text-xs sm:text-sm text-slate-600 mt-0.5">Complimentary 5-minute crossing from Nehru Trophy Finishing Point at check-in and checkout.</p></div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-orange-50 text-orange-600 shrink-0"><Waves className="w-5 h-5" /></div>
                  <div><p className="font-bold text-slate-900 text-sm sm:text-base">Direct Punnamada Lake Views</p><p className="text-xs sm:text-sm text-slate-600 mt-0.5">Modern lakefront rooms directly opposite the iconic boat race finishing point — zero road noise.</p></div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 shrink-0"><ShieldCheck className="w-5 h-5" /></div>
                  <div><p className="font-bold text-slate-900 text-sm sm:text-base">Entire Private 2nd Floor for Guests</p><p className="text-xs sm:text-sm text-slate-600 mt-0.5">Host family lives on the ground floor; guests get 2 private AC rooms with attached bathrooms.</p></div>
                </div>
                <div className="flex items-start gap-3.5">
                  <div className="p-2 rounded-xl bg-orange-50 text-orange-600 shrink-0"><Clock className="w-5 h-5" /></div>
                  <div><p className="font-bold text-slate-900 text-sm sm:text-base">Fast Direct Host Support</p><p className="text-xs sm:text-sm text-slate-600 mt-0.5">Abhijith replies on WhatsApp or phone in under 5 minutes — zero OTA commission.</p></div>
                </div>
              </div>

              {/* Compact 3-Step Speedboat Strip */}
              <div id="arrival" className="pb-8 border-b border-slate-200 scroll-mt-24">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3">How Speedboat Arrival Works</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl border border-slate-200 bg-white shadow-sm flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-sky-500 text-white font-black text-xs flex items-center justify-center shrink-0">1</span>
                    <div><h3 className="font-bold text-slate-900 text-sm">Arrive at Finishing Point</h3><p className="text-xs text-slate-500 mt-0.5">Come by car or cab to Nehru Trophy Finishing Point.</p></div>
                  </div>
                  <div className="p-4 rounded-2xl border border-orange-200 bg-orange-50/60 shadow-sm flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center shrink-0">2</span>
                    <div><h3 className="font-bold text-slate-900 text-sm">5-Min Free Speedboat</h3><p className="text-xs text-slate-600 mt-0.5">Abhijith picks you up with luggage help to our dock.</p></div>
                  </div>
                  <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 shadow-sm flex items-start gap-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">3</span>
                    <div><h3 className="font-bold text-slate-900 text-sm">Free Checkout Drop-off</h3><p className="text-xs text-slate-600 mt-0.5">Returned the same way by 11&nbsp;AM. Extra town trips: {formatINR(PRICING.extraBoatTrip)}.</p></div>
                  </div>
                </div>
              </div>

              {/* Where You Sleep */}
              <div id="stay" className="pb-8 border-b border-slate-200 scroll-mt-24">
                <div className="flex items-baseline justify-between mb-2">
                  <h2 className="text-2xl font-extrabold text-slate-900">Where you&apos;ll sleep</h2>
                  <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-md border border-orange-200">2 Identical Lakefront Rooms</span>
                </div>
                <p className="text-sm text-slate-600 mb-6 font-medium">Our 2 identical Lake View Premium Rooms, crafted with authentic Kerala wooden interiors and direct views of Punnamada Lake.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[1, 2].map(n => (
                    <div key={n} className="p-6 rounded-3xl border border-slate-200 hover:border-sky-400 transition-all bg-white shadow-sm hover:shadow-md">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2"><BedDouble className="w-5 h-5 text-sky-500" /><span className="font-bold text-xs text-slate-500 uppercase tracking-wider">Bedroom {n}</span></div>
                        <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">From {formatINR(PRICING.room1Night)}/night</span>
                      </div>
                      <h3 className="font-extrabold text-lg text-slate-900 mb-1">Lake View Premium Room</h3>
                      <p className="text-sm text-slate-600 mb-4 leading-relaxed">Modern, comfortable king bed room with direct panoramic Punnamada Lake views, split air conditioning, and private en-suite bathroom.</p>
                      <div className="text-xs font-bold text-sky-700 bg-sky-50 border border-sky-100 px-3 py-1.5 rounded-xl inline-block">King Bed · Lake View · AC · Extra Mattress</div>
                    </div>
                  ))}
                </div>
                <p className="text-xs font-semibold text-slate-600 mt-4">
                  Book both bedrooms together for the entire private 2nd floor from <strong className="text-slate-900">{formatINR(PRICING.wholeFloorNight)}/night</strong> (extra adult above 5 yrs: {formatINR(PRICING.extraAdultNight)}/night).
                </p>
              </div>

              {/* Amenities */}
              <div id="amenities" className="pb-8 border-b border-slate-200 bg-white p-8 rounded-3xl border shadow-sm scroll-mt-24">
                <h2 className="text-2xl font-extrabold text-slate-900 mb-6">What this place offers</h2>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">Included in Every Stay</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-slate-800 text-sm mb-7">
                  <div className="flex items-center gap-3.5 py-1"><Waves className="w-5 h-5 text-sky-500 shrink-0" /><span className="font-medium">Direct Punnamada Lake views &amp; stunning sunsets</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Anchor className="w-5 h-5 text-orange-500 shrink-0" /><span className="font-medium">Speedboat pickup &amp; drop-off — complimentary</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Wifi className="w-5 h-5 text-sky-500 shrink-0" /><span className="font-medium">High-speed Wi-Fi throughout property</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Wind className="w-5 h-5 text-sky-500 shrink-0" /><span className="font-medium">24/7 Air Conditioning in both rooms</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Coffee className="w-5 h-5 text-orange-500 shrink-0" /><span className="font-medium">Morning tea &amp; authentic Kerala breakfast</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Clock className="w-5 h-5 text-sky-500 shrink-0" /><span className="font-medium">24/7 dedicated on-site host assistance</span></div>
                  <div className="flex items-center gap-3.5 py-1"><ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" /><span className="font-medium">Private 2-bedroom 2nd floor — attached bathrooms</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Droplets className="w-5 h-5 text-sky-500 shrink-0" /><span className="font-medium">24/7 Hot water in all attached bathrooms</span></div>
                  <div className="flex items-center gap-3.5 py-1"><Compass className="w-5 h-5 text-sky-500 shrink-0" /><span className="font-medium">Views of Nehru Trophy Finishing Point across the lake</span></div>
                </div>
                <div className="border-t border-slate-100 pt-5">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">Water Experiences (Available at Extra Charge)</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-sky-50 border border-sky-100"><Waves className="w-5 h-5 text-sky-600 shrink-0" /><div><p className="font-bold text-slate-900 text-sm">Shikara Rides</p><p className="text-[11px] text-slate-500">Traditional backwater boat</p></div></div>
                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-sky-50 border border-sky-100"><Anchor className="w-5 h-5 text-sky-600 shrink-0" /><div><p className="font-bold text-slate-900 text-sm">Kayaking</p><p className="text-[11px] text-slate-500">Explore the backwaters</p></div></div>
                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-orange-50 border border-orange-100"><Sparkles className="w-5 h-5 text-orange-500 shrink-0" /><div><p className="font-bold text-slate-900 text-sm">Speedboat Rides</p><p className="text-[11px] text-slate-500">Thrilling lake rides</p></div></div>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-2 font-medium">Contact Abhijith to arrange any of these experiences during your stay.</p>
                </div>
              </div>

              {/* Why Book Direct (short 5-row table) */}
              <div className="pb-8 border-b border-slate-200">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">Save 20–25% Booking Direct</h2>
                <p className="text-sm text-slate-600 mb-4 font-medium">Skip OTA commissions — deal directly with host Abhijith.</p>
                <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                  <table className="w-full text-sm text-left">
                    <thead>
                      <tr className="bg-slate-900 text-white text-xs">
                        <th className="px-4 py-3 font-bold rounded-tl-xl">Benefit</th>
                        <th className="px-4 py-3 font-bold text-center text-sky-300">Zen Direct</th>
                        <th className="px-4 py-3 font-bold text-center text-slate-400 rounded-tr-xl">Airbnb / MMT</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[
                        ['Room rate', 'Direct Host Rate', '+15–25% markup'],
                        ['Service fee', '₹0', `${formatINR(PRICING.otaServiceFeeMin)}–${formatINR(PRICING.otaServiceFeeMax)}`],
                        ['Speedboat transfer', '✅ Free', '❌ Not included'],
                        ['Kerala breakfast', '✅ Included', '❌ Extra cost'],
                        ['Host response', '< 5 mins', '24–48 hrs'],
                      ].map(([feature, direct, ota], i) => (
                        <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                          <td className="px-4 py-2.5 font-medium text-slate-700">{feature}</td>
                          <td className="px-4 py-2.5 text-center font-bold text-emerald-700 bg-emerald-50/60">{direct}</td>
                          <td className="px-4 py-2.5 text-center text-slate-500">{ota}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Things to Know */}
              <div className="pb-8 border-b border-slate-200">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-4">Things to Know</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-slate-600">
                  <div className="bg-white p-5 rounded-2xl border border-slate-200"><h3 className="font-bold text-slate-900 mb-2">Check-in &amp; Checkout</h3><p className="leading-relaxed font-bold text-slate-900">Check-in: 2:00 PM</p><p className="leading-relaxed font-bold text-slate-900">Checkout: 11:00 AM</p><p className="leading-relaxed text-slate-500 mt-1">Flexible timing on request.</p></div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200"><h3 className="font-bold text-slate-900 mb-2">Speedboat Transfer</h3><p className="leading-relaxed font-medium text-emerald-700">Free pickup &amp; drop-off</p><p className="leading-relaxed text-slate-500 mt-1">Extra town trips: <span className="font-bold text-slate-700">{formatINR(PRICING.extraBoatTrip)}/trip</span></p></div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200"><h3 className="font-bold text-slate-900 mb-2">Guest Policy</h3><p className="leading-relaxed font-medium text-slate-800">Couples, families, solo &amp; women&apos;s groups</p><p className="leading-relaxed text-amber-700 font-semibold mt-1">No bachelor or all-male groups.</p></div>
                  <div className="bg-white p-5 rounded-2xl border border-slate-200"><h3 className="font-bold text-slate-900 mb-2">Advance &amp; Refunds</h3><p className="leading-relaxed font-bold text-slate-900">25% advance to confirm</p><p className="leading-relaxed text-slate-600">Balance due at check-in</p><p className="leading-relaxed text-emerald-700 font-semibold mt-1">100% refund: 15+ days</p><p className="leading-relaxed text-slate-600">50% refund: 7–14 days</p><Link href="/terms-and-conditions" className="inline-block text-sky-600 font-bold hover:underline mt-1.5">Full policy →</Link></div>
                </div>
              </div>

              {/* Google Reviews */}
              <div className="pb-8 border-b border-slate-200">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <GoogleIcon />
                    <span className="text-lg font-extrabold text-slate-900">Google Reviews</span>
                  </div>
                  <a
                    href="https://maps.google.com/?q=9.5016131229736,76.35738157806414"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-bold text-sky-600 hover:text-sky-800 transition-colors flex items-center gap-1"
                  >
                    View on Google Maps ↗
                  </a>
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl p-3 mb-5 flex flex-row items-center gap-4 shadow-sm">
                  <div className="flex flex-col items-center shrink-0 px-2">
                    <span className="text-3xl font-black text-slate-900 leading-none">4.9</span>
                    <div className="flex items-center gap-0.5 mt-1"><StarRow cls="w-3 h-3" /></div>
                    <span className="text-[10px] text-slate-500 font-medium mt-0.5">48 reviews</span>
                  </div>
                  <div className="flex-1 w-full space-y-1">
                    {[{ s: 5, p: 98 }, { s: 4, p: 2 }, { s: 3, p: 0 }, { s: 2, p: 0 }, { s: 1, p: 0 }].map(({ s, p }) => (
                      <div key={s} className="flex items-center gap-1.5 text-[10px]">
                        <span className="text-slate-600 font-medium w-2.5 shrink-0">{s}</span>
                        <svg className="w-2.5 h-2.5 shrink-0" viewBox="0 0 20 20" fill="#FBBC05"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden"><div className="h-1.5 rounded-full bg-[#FBBC05]" style={{ width: p + '%' }} /></div>
                      </div>
                    ))}
                  </div>
                </div>

                <ReviewsCarousel reviews={reviews} />
                <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
                  <GoogleIcon /><span>Verified Guest Highlights · 4.9★ across 48 Google reviews</span>
                </div>
              </div>

              {/* FAQ (client island) */}
              <FaqAccordion faqs={faqs} />

            </div>

            {/* RIGHT COLUMN: Sticky Booking Widget */}
            <div id="booking" className="hidden lg:block lg:col-span-1 h-full scroll-mt-24">
              <div className="sticky top-20 z-30">
                <BookingWidget />
              </div>
            </div>

          </div>
        </main>

        {/* Footer */}
        <SiteFooter />

      </div>
    </BookingProvider>
  );
}
