'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  drywallTextures,
  type TexturePhoto,
  type TextureSample,
} from '../lib/textures';

type LightboxPhoto = { src: string; caption: string };

function TextureImage({
  photo,
  onOpen,
  sizes,
  aspectClass,
}: {
  photo: TexturePhoto;
  onOpen?: (photo: LightboxPhoto) => void;
  sizes: string;
  aspectClass: string;
}) {
  const image = (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      sizes={sizes}
      className="object-cover group-hover:scale-105 transition-transform duration-300"
      loading="eager"
    />
  );

  if (!onOpen) {
    return <div className={`relative block w-full overflow-hidden bg-slate-100 ${aspectClass}`}>{image}</div>;
  }

  return (
    <button
      type="button"
      onClick={() => onOpen({ src: photo.src, caption: photo.caption })}
      className={`group relative block w-full overflow-hidden bg-slate-100 ${aspectClass} focus:outline-none focus:ring-2 focus:ring-[#FFAB00]`}
      aria-label={`View photo: ${photo.caption}`}
    >
      {image}
    </button>
  );
}

function TextureVideo({
  src,
  posterSrc,
  label,
  autoplay,
  aspectClass = 'aspect-[16/9]',
}: {
  src: string;
  posterSrc: string;
  label: string;
  autoplay: boolean;
  aspectClass?: string;
}) {
  return (
    <div className={`relative bg-slate-100 ${aspectClass}`}>
      <video
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay={autoplay}
        muted
        loop
        playsInline
        controls
        preload={autoplay ? 'auto' : 'metadata'}
        poster={posterSrc}
        aria-label={label}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  );
}

function TextureCard({
  texture,
  onOpen,
  autoplayVideo,
  featured,
}: {
  texture: TextureSample;
  onOpen?: (photo: LightboxPhoto) => void;
  autoplayVideo: boolean;
  featured?: boolean;
}) {
  return (
    <article className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      {texture.video && (
        <TextureVideo
          src={texture.video.src}
          posterSrc={texture.video.posterSrc}
          label={texture.video.label}
          autoplay={autoplayVideo}
          aspectClass={texture.video.aspectClass}
        />
      )}
      {!texture.video && texture.photos.length > 0 && (
        <div className={texture.photos.length > 1 ? 'grid grid-cols-2 gap-px bg-slate-100' : ''}>
          {texture.photos.map((photo) => (
            <TextureImage
              key={photo.src}
              photo={photo}
              onOpen={onOpen}
              sizes={
                texture.photos.length > 1
                  ? '(max-width: 768px) 50vw, 20rem'
                  : '(max-width: 768px) 100vw, 36rem'
              }
              aspectClass="aspect-[4/3]"
            />
          ))}
        </div>
      )}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <h3 className="text-xl font-bold text-[#1A1A1A]">{texture.name}</h3>
          {texture.style && (
            <span className="text-xs font-semibold bg-[#0056B3]/10 text-[#0056B3] px-3 py-1 rounded-full">
              {texture.style}
            </span>
          )}
        </div>
        <p className="text-sm text-[#424242] leading-relaxed">{texture.description}</p>
        {texture.variants && texture.variants.length > 0 && (
          <div className={`mt-6 grid grid-cols-1 gap-4 ${featured ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {texture.variants.map((variant) => (
              <div key={variant.id}>
                {variant.video && (
                  <div className="overflow-hidden rounded-xl border border-slate-100">
                    <TextureVideo
                      src={variant.video.src}
                      posterSrc={variant.video.posterSrc}
                      label={variant.video.label}
                      autoplay={autoplayVideo}
                      aspectClass={variant.video.aspectClass}
                    />
                  </div>
                )}
                {variant.photos.length > 0 && (
                  <div className={`${variant.video ? 'mt-3 ' : ''}${variant.photos.length > 1 ? 'grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-100' : ''}`}>
                    {variant.photos.map((photo) => (
                      <TextureImage
                        key={photo.src}
                        photo={photo}
                        onOpen={onOpen}
                        sizes={
                          variant.photos.length > 1
                            ? '(max-width: 640px) 50vw, 10rem'
                            : featured
                              ? '(max-width: 640px) 100vw, 20rem'
                              : '(max-width: 640px) 100vw, 16rem'
                        }
                        aspectClass={
                          variant.photos.length > 1
                            ? 'aspect-[4/3]'
                            : 'aspect-[4/3] rounded-xl border border-slate-100'
                        }
                      />
                    ))}
                  </div>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <h4 className="text-sm font-bold text-[#1A1A1A]">{variant.name}</h4>
                </div>
                <p className="mt-1 text-sm text-[#424242] leading-relaxed">{variant.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

/** Gallery section for wall texture samples. Stills plus a looping Santa Fe clip; more samples can be added in lib/textures.ts. */
export function DrywallTextures({
  onOpen,
}: {
  onOpen?: (photo: LightboxPhoto) => void;
}) {
  const [autoplayVideo, setAutoplayVideo] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setAutoplayVideo(!mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (drywallTextures.length === 0) return null;

  const [featured, ...rest] = drywallTextures;

  return (
    <section id="drywall-textures" className="scroll-mt-24 py-16 sm:py-20 bg-[#F8FAFC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-3 text-[#1A1A1A]">
          Wall textures we offer
        </h2>
        <p className="text-center text-[#424242] mb-10 sm:mb-12 max-w-2xl mx-auto">
          Samples of the finishes we match on drywall repairs. Matching the existing wall is part of every repair. We also match orange peel and smooth walls; more photos are on the way.
        </p>

        <div className="mb-8">
          <TextureCard
            texture={featured}
            onOpen={onOpen}
            autoplayVideo={autoplayVideo}
            featured
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {rest.map((texture) => (
            <TextureCard
              key={texture.id}
              texture={texture}
              onOpen={onOpen}
              autoplayVideo={false}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
