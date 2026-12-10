'use client';

import { useRef, useState } from 'react';
import GoogleIcon from './GoogleIcon';

export interface ReviewItem {
  initials: string;
  color: string;
  name: string;
  time: string;
  text: string;
}

const StarRow = ({ cls = 'w-3.5 h-3.5' }: { cls?: string }) => (
  <>
    {[1, 2, 3, 4, 5].map((s) => (
      <svg key={s} className={cls} viewBox="0 0 20 20" fill="#FBBC05">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))}
  </>
);

/**
 * Responsive Google Reviews display: horizontal scroll-snap carousel with
 * pagination dots on mobile (< sm) and a 2-column grid on sm+ viewports.
 */
export default function ReviewsCarousel({ reviews }: { reviews: ReviewItem[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    if (children.length === 0) return;

    const viewportCenter = el.scrollLeft + el.clientWidth / 2;
    let closestIdx = 0;
    let minDist = Infinity;

    for (let i = 0; i < children.length; i++) {
      const childCenter = children[i].offsetLeft + children[i].offsetWidth / 2;
      const dist = Math.abs(childCenter - viewportCenter);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = i;
      }
    }

    setActiveIdx(closestIdx);
  };

  const scrollToReview = (idx: number) => {
    const el = scrollRef.current;
    const target = el?.children[idx] as HTMLElement | undefined;
    if (!el || !target) return;

    const targetLeft = target.offsetLeft - (el.clientWidth - target.offsetWidth) / 2;
    el.scrollTo({ left: targetLeft, behavior: 'smooth' });
  };

  return (
    <div>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-3 overflow-x-auto snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] sm:grid sm:grid-cols-2 sm:overflow-visible sm:snap-none"
      >
        {reviews.map((r, i) => (
          <div
            key={i}
            className="w-[85%] shrink-0 snap-center sm:w-auto sm:shrink sm:snap-align-none bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full text-white font-bold flex items-center justify-center text-sm shrink-0"
                  style={{ background: r.color }}
                >
                  {r.initials}
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900 leading-tight">{r.name}</p>
                  <p className="text-[11px] text-slate-600 font-medium">{r.time}</p>
                </div>
              </div>
              <GoogleIcon />
            </div>
            <div className="flex items-center gap-0.5 mb-2.5">
              <StarRow cls="w-3.5 h-3.5" />
            </div>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{r.text}</p>
          </div>
        ))}
      </div>

      {/* Mobile pagination dots */}
      <div className="flex sm:hidden items-center justify-center gap-1.5 mt-3">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            type="button"
            aria-label={`Go to review ${idx + 1}`}
            onClick={() => scrollToReview(idx)}
            className={`block rounded-full transition-all duration-300 ${
              activeIdx === idx ? 'w-5 h-2 bg-orange-500' : 'w-2 h-2 bg-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
