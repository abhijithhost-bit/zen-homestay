'use client';

import { Star, MessageCircle, Phone, Calendar, Minus, Plus, Home, BedDouble } from 'lucide-react';
import { useBooking } from './BookingProvider';
import { PRICING, formatINR } from '@/lib/pricing';

export default function BookingWidget() {
  const {
    tier, setTier,
    currentTier,
    guests, kids, nights, hasSelectedDates, totalPrice,
    room1NightlyRate, wholeFloorNightlyRate,
    extraPersonFeePerNight, extraPersonFeeTotal,
    formattedCheckIn, formattedCheckOut, whatsappBookingUrl,
    handleGuestChange, handleKidsChange, applyPreset,
    setActiveDateStep, setShowCalendar,
    availabilityLoading,
    isCurrentSelectionAvailable,
    is1RoomAvailable,
    isWholeFloorAvailable,
  } = useBooking();

  const otaEstimatedPrice = Math.round(totalPrice * 1.33);

  return (
    <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-xl space-y-3">

      {/* Special Offer Header Pill */}
      <div className="w-fit mx-auto bg-linear-to-r from-orange-500 to-amber-500 text-white text-[9.5px] font-bold py-0.5 px-3 rounded-full text-center tracking-wide uppercase shadow-sm">
        Direct Host Rate · Zero Commission
      </div>

      {/* Price & Rating Header */}
      <div className="flex items-baseline justify-between">
        <div>
          {!hasSelectedDates ? (
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-black text-slate-900">
                  From ₹{currentTier.basePrice.toLocaleString('en-IN')}
                </span>
                <span className="text-slate-500 font-bold text-xs">/ night</span>
              </div>
              <p className="text-[10.5px] font-semibold text-emerald-700">
                Pick dates for live total &amp; availability
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-baseline gap-1.5">
                <span suppressHydrationWarning className="text-2xl font-black text-slate-900">₹{totalPrice.toLocaleString('en-IN')}</span>
                <span suppressHydrationWarning className="text-slate-500 font-bold text-xs">
                  / {nights} {nights === 1 ? 'night' : 'nights'}
                </span>
              </div>
              {/* OTA price comparison anchor */}
              <div className="flex items-center gap-1.5 mt-0.5">
                <span suppressHydrationWarning className="text-[10.5px] text-slate-500 line-through">₹{otaEstimatedPrice.toLocaleString('en-IN')} on OTAs</span>
                <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md">Save ~25%</span>
              </div>
            </>
          )}
        </div>
        <div className="flex items-center gap-1 text-xs font-bold text-slate-900">
          <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
          <span>4.9</span>
          <span className="text-slate-500 font-normal">(48)</span>
        </div>
      </div>

      {/* TIER SELECTION CARDS */}
      <div className="space-y-2">
        <div className="grid grid-cols-1 gap-2">
          {/* Option 1: 1 Bedroom */}
          <button
            type="button"
            onClick={() => setTier('1-room')}
            className={`px-3.5 py-3 rounded-2xl border text-left transition-all cursor-pointer touch-manipulation flex items-center justify-between group ${
              tier === '1-room' 
                ? 'border-orange-500 bg-orange-50/50 shadow-sm ring-2 ring-orange-200' 
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                tier === '1-room' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                <BedDouble className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-extrabold text-[13px] text-slate-900">1 Bedroom</span>
                  <span className="text-[9.5px] font-extrabold text-sky-700 bg-sky-50 px-1.5 py-0.5 rounded border border-sky-100">King</span>
                  {hasSelectedDates && !is1RoomAvailable && (
                    <span className="text-[9.5px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">Sold Out</span>
                  )}
                </div>
                <p className="text-[10.5px] text-slate-500 mt-0.5 truncate">Direct lake view · Extra bed on request</p>
              </div>
            </div>
            <span suppressHydrationWarning className="text-[13px] font-black text-slate-900 shrink-0 pl-2">
              {availabilityLoading ? '...' : `₹${room1NightlyRate.toLocaleString('en-IN')}`}<span className="text-[10px] font-semibold text-slate-500">/nt</span>
            </span>
          </button>

          {/* Option 2: 2 Bedrooms (Entire Floor) */}
          <button
            type="button"
            onClick={() => setTier('whole-floor')}
            className={`px-3.5 py-3 rounded-2xl border text-left transition-all cursor-pointer touch-manipulation flex items-center justify-between group ${
              tier === 'whole-floor' 
                ? 'border-orange-500 bg-orange-50/70 shadow-sm ring-2 ring-orange-200' 
                : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className={`p-2 rounded-xl shrink-0 transition-colors ${
                tier === 'whole-floor' ? 'bg-orange-500 text-white' : 'bg-slate-100 text-slate-600'
              }`}>
                <Home className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-extrabold text-[13px] text-slate-900">2 Bedrooms</span>
                  <span className="text-[9.5px] font-black text-orange-700 bg-orange-100 px-1.5 py-0.5 rounded">Entire Floor</span>
                  {hasSelectedDates && !isWholeFloorAvailable && (
                    <span className="text-[9.5px] font-bold text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200">Sold Out</span>
                  )}
                </div>
                <p className="text-[10.5px] text-slate-500 mt-0.5 truncate">Both lakefront rooms · Private 2nd floor</p>
              </div>
            </div>
            <span suppressHydrationWarning className="text-[13px] font-black text-slate-900 shrink-0 pl-2">
              {availabilityLoading ? '...' : `₹${wholeFloorNightlyRate.toLocaleString('en-IN')}`}<span className="text-[10px] font-semibold text-slate-500">/nt</span>
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Booking Box */}
      <div className="border border-slate-200 rounded-2xl overflow-hidden divide-y divide-slate-200 bg-slate-50/70 text-xs font-medium">

        {/* Date Picker Row */}
        <div className="grid grid-cols-2 divide-x divide-slate-200 bg-white">
          <button
            type="button"
            onClick={() => { setActiveDateStep('checkIn'); setShowCalendar(true); }}
            className="px-3 py-2.5 hover:bg-slate-50 transition-colors text-left block w-full group cursor-pointer touch-manipulation select-none"
          >
            <div className="flex items-center justify-between mb-0.5 pointer-events-none">
              <span className="font-extrabold uppercase text-[9.5px] text-slate-500 tracking-wider">Check-in</span>
              <Calendar className="w-3.5 h-3.5 text-sky-600 group-hover:scale-110 transition-transform" />
            </div>
            <div suppressHydrationWarning className="text-slate-900 font-black text-xs sm:text-[13px] truncate pointer-events-none">{formattedCheckIn || 'Select Date'}</div>
            <span className="text-[9.5px] text-slate-400 font-semibold block pointer-events-none">2:00 PM</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveDateStep('checkOut'); setShowCalendar(true); }}
            className="px-3 py-2.5 hover:bg-slate-50 transition-colors text-left block w-full group cursor-pointer touch-manipulation select-none"
          >
            <div className="flex items-center justify-between mb-0.5 pointer-events-none">
              <span className="font-extrabold uppercase text-[9.5px] text-slate-500 tracking-wider">Checkout</span>
              {hasSelectedDates && (
                <span suppressHydrationWarning className="text-[9.5px] font-black text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200">
                  {nights}N
                </span>
              )}
            </div>
            <div suppressHydrationWarning className="text-slate-900 font-black text-xs sm:text-[13px] truncate pointer-events-none">{formattedCheckOut || 'Select Date'}</div>
            <span className="text-[9.5px] text-slate-400 font-semibold block pointer-events-none">11:00 AM</span>
          </button>
        </div>

        {/* Quick Stay Presets & Calendar Trigger */}
        <div className="px-2.5 py-2 bg-slate-50/80 flex items-center justify-between gap-1.5 text-[11px] font-bold">
          <span className="text-[9.5px] font-extrabold uppercase text-slate-400 shrink-0">Stay:</span>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            {[1, 2, 3].map(n => (
              <button
                key={n}
                type="button"
                aria-label={`${n} ${n === 1 ? 'Night' : 'Nights'}`}
                onClick={() => applyPreset(n, 0)}
                className={`px-2.5 sm:px-2 py-1.5 sm:py-0.5 rounded-lg border transition-all cursor-pointer touch-manipulation whitespace-nowrap ${
                  nights === n 
                    ? 'bg-orange-500 text-white border-orange-500 shadow-sm font-extrabold' 
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-orange-50'
                }`}
              >
                {n}N
              </button>
            ))}
            <button
              type="button"
              onClick={() => { setActiveDateStep('checkIn'); setShowCalendar(true); }}
              className="px-2.5 sm:px-2 py-1.5 sm:py-0.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 font-extrabold hover:bg-sky-100 transition-all cursor-pointer touch-manipulation inline-flex items-center gap-1 whitespace-nowrap"
            >
              <Calendar className="w-3 h-3 shrink-0" />
              <span>Calendar</span>
            </button>
          </div>
        </div>

        {/* Compact Side-by-Side Guests & Children Row */}
        <div className="grid grid-cols-2 divide-x divide-slate-200 bg-white">
          <div className="px-3 py-2 flex flex-col gap-1">
            <span className="font-extrabold uppercase text-[9.5px] text-slate-500 leading-none">
              Guests <span className="font-normal normal-case text-slate-400">(max {currentTier.maxGuests})</span>
            </span>
            <div className="flex items-center justify-between pt-0.5 touch-manipulation">
              <button
                type="button"
                onClick={() => handleGuestChange(-1)}
                disabled={guests <= 1}
                aria-label="Decrease guests"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-800 hover:border-slate-400 disabled:opacity-25 disabled:cursor-not-allowed bg-slate-50 hover:bg-white transition-all active:scale-90 cursor-pointer select-none"
              >
                <Minus className="w-3.5 h-3.5 pointer-events-none stroke-3" />
              </button>
              <span className="font-black text-sm text-slate-900 select-none">{guests}</span>
              <button
                type="button"
                onClick={() => handleGuestChange(1)}
                disabled={guests >= currentTier.maxGuests}
                aria-label="Increase guests"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-800 hover:border-slate-400 disabled:opacity-25 disabled:cursor-not-allowed bg-slate-50 hover:bg-white transition-all active:scale-90 cursor-pointer select-none"
              >
                <Plus className="w-3.5 h-3.5 pointer-events-none stroke-3" />
              </button>
            </div>
          </div>

          <div className="px-3 py-2 flex flex-col gap-1">
            <span className="font-extrabold uppercase text-[9.5px] text-slate-500 leading-none">
              Kids <span className="font-normal normal-case text-slate-400">(&lt;5 yrs free)</span>
            </span>
            <div className="flex items-center justify-between pt-0.5 touch-manipulation">
              <button
                type="button"
                onClick={() => handleKidsChange(-1)}
                disabled={kids <= 0}
                aria-label="Decrease children"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-800 hover:border-slate-400 disabled:opacity-25 disabled:cursor-not-allowed bg-slate-50 hover:bg-white transition-all active:scale-90 cursor-pointer select-none"
              >
                <Minus className="w-3.5 h-3.5 pointer-events-none stroke-3" />
              </button>
              <span className="font-black text-sm text-slate-900 select-none">{kids}</span>
              <button
                type="button"
                onClick={() => handleKidsChange(1)}
                disabled={kids >= 4}
                aria-label="Increase children"
                className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-slate-300 flex items-center justify-center text-slate-800 hover:border-slate-400 disabled:opacity-25 disabled:cursor-not-allowed bg-slate-50 hover:bg-white transition-all active:scale-90 cursor-pointer select-none"
              >
                <Plus className="w-3.5 h-3.5 pointer-events-none stroke-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Conditional Alert — only shown when sold out or extra guest fee applies */}
        {hasSelectedDates && (!isCurrentSelectionAvailable || extraPersonFeeTotal > 0) && (
          <div className={`px-3 py-2 font-bold text-[11px] flex items-center justify-between ${
            isCurrentSelectionAvailable ? 'bg-sky-50 text-sky-900' : 'bg-rose-50 text-rose-800'
          }`}>
            {!isCurrentSelectionAvailable ? (
              <span>✕ Sold out for selected dates ({nights}N)</span>
            ) : (
              <>
                <span className="text-sky-700 font-semibold">
                  Extra guest · {formatINR(PRICING.extraAdultNight)}/nt <span className="text-[10px] font-normal text-sky-500">({extraPersonFeePerNight / PRICING.extraAdultNight})</span>
                </span>
                <span className="font-black text-orange-600">+₹{extraPersonFeeTotal.toLocaleString('en-IN')}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-2">
        <a
          href={whatsappBookingUrl}
          target="_blank"
          rel="noreferrer"
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-sm tracking-wide transition-all shadow-lg active:scale-[0.98] ${
            !hasSelectedDates || isCurrentSelectionAvailable
              ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/25 hover:shadow-orange-500/40'
              : 'bg-amber-600 hover:bg-amber-700 text-white shadow-amber-600/25'
          }`}
        >
          <MessageCircle className="w-4 h-4 fill-current" />
          {!hasSelectedDates || isCurrentSelectionAvailable ? 'Reserve via WhatsApp' : 'Inquire on WhatsApp (Sold Out)'}
        </a>

        <a
          href="tel:+917012761588"
          className="w-full flex items-center justify-center gap-2 bg-linear-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white py-2.5 sm:py-2 rounded-xl font-bold text-xs tracking-wide transition-all shadow-sm active:scale-[0.98]"
        >
          <Phone className="w-3.5 h-3.5 fill-current" />
          <span>Call Abhijith · +91 7012 761 588</span>
        </a>
      </div>

      {/* Compact Trust & Policy Strip */}
      <div className="text-center space-y-1 pt-0.5 border-t border-slate-100">
        <p className="text-[10.5px] text-slate-600 font-semibold">
          Free speedboat · Kerala breakfast · Replies in &lt; 5 mins
        </p>
        <p className="text-[10.5px] text-emerald-700 font-bold">
          25% advance · 100% refund 15+ days prior
        </p>
      </div>

    </div>
  );
}
