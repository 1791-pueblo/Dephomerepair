'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';

type Photo = { src: string; caption: string };

const SRC_FIXES: Record<string, string> = {
  '/gallery/bathroom-pony-wall-vanity-finished.jpg':
    'https://raw.githubusercontent.com/1791-pueblo/Dephomerepair/main/bathroom-pony-wall-vanity-finished.jpg',
};

function resolveSrc(src: string) {
  return SRC_FIXES[src] ?? src;
}

export function ProjectPhotoSlider({
  photos,
  projectType,
  onOpen,
}: {
  photos: Photo[];
  projectType: 'sequence' | 'before-after' | 'single';
  onOpen: (photo: Photo) => void;
}) {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const total = photos.length;
  // Photos taller than the 4:3 frame are shown whole (object-contain) over a blurred fill.
  // Photos at 4:3 or wider keep object-cover so landscape slides look as before.
  const [portraitSrcs, setPortraitSrcs] = useState<Record<string, boolean>>({});

  const currentSrc = total > 0 ? resolveSrc(photos[Math.min(index, total - 1)].src) : '';
  const showWhole = portraitSrcs[currentSrc] === true;

  // Measured from the rendered image itself, so remote photos work the same as local ones.
  const measurePhoto = (img: HTMLImageElement | null) => {
    if (!img || !currentSrc || !img.complete || img.naturalHeight === 0) return;
    const tallerThanFrame = img.naturalWidth / img.naturalHeight < 4 / 3 - 0.01;
    setPortraitSrcs((prev) => (prev[currentSrc] === tallerThanFrame ? prev : { ...prev, [currentSrc]: tallerThanFrame }));
  };

  if (total === 0) return null;

  if (total === 1) {
    const photo = photos[0];
    const src = resolveSrc(photo.src);
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen({ ...photo, src });
        }}
        className="group relative aspect-[4/3] max-w-md overflow-hidden rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition focus:outline-none focus:ring-2 focus:ring-[#FFAB00]"
        aria-label={`View photo: ${photo.caption}`}
      >
        <Image src={src} alt={photo.caption} fill sizes="(max-width: 640px) 100vw, 28rem" className="object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
        <span className="absolute top-2 right-2 bg-green-500 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow">✓ Completed</span>
      </button>
    );
  }

  const go = (dir: -1 | 1) => setIndex((i) => (i + dir + total) % total);
  const photo = photos[index];
  const src = resolveSrc(photo.src);

  const onTouchStart = (e: React.TouchEvent) => {
    e.stopPropagation();
    startX.current = e.touches[0].clientX;
    swiped.current = false;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    e.stopPropagation();
    if (startX.current == null) return;
    const delta = e.changedTouches[0].clientX - startX.current;
    startX.current = null;
    if (Math.abs(delta) < 40) return;
    swiped.current = true;
    go(delta < 0 ? 1 : -1);
  };

  return (
    <div className="relative max-w-3xl">
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-100 shadow-sm bg-slate-50"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (swiped.current) return;
            onOpen({ ...photo, src });
          }}
          className="absolute inset-0 z-0 focus:outline-none focus:ring-2 focus:ring-[#FFAB00] rounded-2xl"
          aria-label={`View photo: ${photo.caption}`}
        >
          {showWhole && (
            <>
              {/* Blurred, darkened copy of the same photo fills the frame behind portrait shots. Same src, so it is served from cache. */}
              <Image
                src={src}
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 768px) 100vw, 48rem"
                className="object-cover blur-xl scale-110"
                loading="lazy"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-slate-900/25" />
            </>
          )}
          <Image
            src={src}
            alt={photo.caption}
            fill
            sizes="(max-width: 768px) 100vw, 48rem"
            className={showWhole ? 'object-contain' : 'object-cover'}
            loading="lazy"
            onLoad={(e) => measurePhoto(e.currentTarget)}
            ref={measurePhoto}
          />
        </button>

        {projectType === 'before-after' && index === 0 && (
          <span className="absolute top-3 left-3 z-10 bg-slate-700/90 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">Before</span>
        )}
        {projectType === 'before-after' && index === 1 && (
          <span className="absolute top-3 left-3 z-10 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">After</span>
        )}
        {projectType === 'sequence' && index === 0 && (
          <span className="absolute top-3 left-3 z-10 bg-slate-700/90 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">Start</span>
        )}
        {projectType === 'sequence' && index === total - 1 && (
          <span className="absolute top-3 right-3 z-10 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow">✓ Completed</span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-[#1A1A1A] transition text-xl"
          aria-label="Previous photo"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow flex items-center justify-center text-[#1A1A1A] transition text-xl"
          aria-label="Next photo"
        >
          ›
        </button>
      </div>

      <p className="mt-3 text-sm text-[#424242] text-center min-h-[1.25rem]">{photo.caption}</p>
      <p className="text-center text-xs text-gray-400 mt-1">{index + 1} / {total}</p>

      <div className="mt-3 flex justify-center gap-2">
        {photos.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIndex(i);
            }}
            className={`w-2.5 h-2.5 rounded-full transition ${i === index ? 'bg-[#005683]' : 'bg-slate-300 hover:bg-slate-400'}`}
            aria-label={`Go to photo ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
