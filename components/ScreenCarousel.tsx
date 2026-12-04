'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import type { ScreenGallery } from '@/lib/data';

const PAD = 20; // matches px-5 on the track

// Largest size that shows the whole 720x1377 screen. Set explicitly because `w-auto` would use
// the srcset's intrinsic size, which is tiny on high-density phones.
const FIT_WIDTH = 'min(100vw - 2rem, 90dvh * 720 / 1377)';

type Props = ScreenGallery & {
  /** Accessible name for the list of screens. */
  label: string;
};

export default function ScreenCarousel({ items: screens, accent, accentSoft, bg, label }: Props) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [zoomed, setZoomed] = useState(false);

  // Track which screen is centred, for the dots and arrow states.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const items = Array.from(track.children) as HTMLElement[];
      // At the far end the last card can't snap to the start, so treat it as active.
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
        setActive(items.length - 1);
        return;
      }
      let best = 0;
      let bestDist = Infinity;
      items.forEach((el, i) => {
        const d = Math.abs(el.offsetLeft - track.offsetLeft - PAD - track.scrollLeft);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      setActive(best);
    };
    onScroll();
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setZoomed(false);
  }, [openIndex]);

  // Keep the page behind the fullscreen view from scrolling.
  const isOpen = openIndex !== null;
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight')
        setOpenIndex((i) => (i === null ? i : Math.min(i + 1, screens.length - 1)));
      if (e.key === 'ArrowLeft') setOpenIndex((i) => (i === null ? i : Math.max(i - 1, 0)));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openIndex, screens.length]);

  const scrollTo = (i: number) => {
    const track = trackRef.current;
    const el = track?.children[i] as HTMLElement | undefined;
    if (!track || !el) return;
    track.scrollTo({
      left: el.offsetLeft - track.offsetLeft - PAD,
      behavior: 'smooth',
    });
  };

  const arrow =
    'absolute top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-lg text-ink shadow-md transition hover:bg-white disabled:pointer-events-none disabled:opacity-0 sm:flex';

  return (
    <>
      <div className="relative" style={{ backgroundColor: bg }}>
        <ul
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 py-5 [scrollbar-width:none][&::-webkit-scrollbar]:hidden"
          aria-label={label}
        >
          {screens.map((s, i) => (
            <li
              key={s.src}
              className="w-[72%] shrink-0 snap-start rounded-3xl border-2 border-dashed p-2.5 sm:w-[220px]"
              style={{ borderColor: accent, backgroundColor: accentSoft }}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className="relative block w-full cursor-zoom-in"
                aria-label={`View "${s.title}" screen fullscreen`}
              >
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={720}
                  height={1377}
                  sizes="(min-width: 640px) 220px, 72vw"
                  className="h-auto w-full rounded-2xl border border-black/5 shadow-sm"
                />
                {s.soon ? (
                  <span
                    className="absolute right-2 top-2 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm"
                    style={{ backgroundColor: accent }}
                  >
                    Coming soon
                  </span>
                ) : null}
              </button>
              <div className="px-1 pb-1 pt-3 text-center">
                <h4 className="text-sm font-medium text-ink">{s.title}</h4>
                <p className="mt-1 text-xs text-ink-soft">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`${arrow} left-3`}
          onClick={() => scrollTo(Math.max(active - 1, 0))}
          disabled={active === 0}
          aria-label="Previous screen"
        >
          ‹
        </button>
        <button
          type="button"
          className={`${arrow} right-3`}
          onClick={() => scrollTo(Math.min(active + 1, screens.length - 1))}
          disabled={active === screens.length - 1}
          aria-label="Next screen"
        >
          ›
        </button>

        <div className="flex justify-center gap-1.5 pb-4">
          {screens.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => scrollTo(i)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: i === active ? 18 : 6,
                backgroundColor: i === active ? accent : `${accent}55`,
              }}
              aria-label={`Go to "${s.title}"`}
              aria-current={i === active}
            />
          ))}
        </div>
      </div>

      {/* Portalled to <body>: the card's hover transform would otherwise trap `fixed` inside it.
          Only panning is allowed, since a pinch would zoom the page and stay zoomed after closing.
          Tapping the image zooms it instead. */}
      {openIndex !== null &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex touch-pan-x touch-pan-y overflow-auto overscroll-contain bg-black/90 p-4"
            onClick={() => setOpenIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={screens[openIndex].alt}
          >
            <button
              type="button"
              className="fixed right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-3xl text-white"
              onClick={() => setOpenIndex(null)}
              aria-label="Close fullscreen image"
            >
              ×
            </button>
            <button
              type="button"
              className={`m-auto shrink-0 ${zoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'}`}
              style={{ width: `calc(${FIT_WIDTH} * ${zoomed ? 2 : 1})` }}
              onClick={(e) => {
                e.stopPropagation();
                setZoomed((z) => !z);
              }}
              aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            >
              <Image
                src={screens[openIndex].src}
                alt={screens[openIndex].alt}
                width={720}
                height={1377}
                sizes="100vw"
                className="h-auto w-full rounded-3xl"
              />
            </button>
          </div>,
          document.body
        )}
    </>
  );
}
