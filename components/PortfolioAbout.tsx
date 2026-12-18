'use client';

import Image from 'next/image';
import { Dispatch, SetStateAction } from 'react';
import { ProjectPhotoSlider } from './ProjectPhotoSlider';
import { portfolioProjects } from '../lib/portfolio';
import { DrywallTextures } from './DrywallTextures';

const TESTIMONIALS = [
  { name: "Megan T.", task: "Wall Repair", date: "May 2025", text: "Jason was able to complete our drywall/stair landing replacement job very last minute. He communicated well and got the job done as asked, even picking up materials that didn’t fit in our vehicle. Would recommend.", rating: 5 },
  { name: "Donna M.", task: "Wall Repair", date: "Apr 2025", text: "Jason did a superb repair on the drywall and it looks terrific! He was on time and professional. I would definitely welcome his expertise again and again.", rating: 5 },
  { name: "Tara S.", task: "Plumbing help", date: "Mar 2025", text: "Jason came to replace my garbage disposal which required the dishwasher to be pulled out. He got right to work and was finished in an hour. Did great work! Would hire again.", rating: 5 },
  { name: "Shelley W.", task: "Plumbing help", date: "Mar 2025", text: "Jason was great. I needed to replace my eroded bathtub drain. He purchased the drain for me and was in constant communication. Will definitely use him again.", rating: 5 },
  { name: "Casey H.", task: "Door, Cabinet, & Furniture Repair", date: "Mar 2025", text: "Jason went above and beyond and I would recommend to others. He is very knowledgeable and was able to fix my door with ease. Great communication from start to finish.", rating: 5 },
  { name: "Teresa O.", task: "Window & Blinds Repair", date: "Apr 2025", text: "Jason was timely and communicated throughout the process. He worked smart and hard. I also appreciated that he cleaned up my old materials and disguarded them for me. I will definitely be working with Jason again.", rating: 5 },
];

const TASKRABBIT_PROFILE_URL = 'https://www.taskrabbit.com/profile/jason-p--132';

type Photo = { src: string; caption: string };

export function PortfolioAbout({
  lightbox,
  setLightbox,
}: {
  lightbox: Photo | null;
  setLightbox: Dispatch<SetStateAction<Photo | null>>;
}) {
  return (
    <>
      <section id="portfolio" className="scroll-mt-24 py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-3 text-[#1A1A1A]">Our Work</h2>
          <p className="text-center text-[#424242] mb-10 sm:mb-12">Real projects from local homes — before, during & after. This is the kind of careful, clean work you can expect.</p>
          {portfolioProjects.map((project) => (
            <div key={project.id} className="mb-14 last:mb-0">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <h3 className="text-xl sm:text-2xl font-bold text-[#1A1A1A]">{project.title}</h3>
                <span className="text-xs font-semibold bg-[#0056B3]/10 text-[#0056B3] px-3 py-1 rounded-full">{project.tag}</span>
              </div>
              <p className="text-[#424242] text-sm mb-6 max-w-2xl">{project.description}</p>
              <ProjectPhotoSlider photos={project.photos} projectType={project.type} video={project.video} onOpen={setLightbox} />
              {project.supportPhotos && project.supportPhotos.length > 0 && (
                <div className="mt-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Supporting details</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {project.supportPhotos.map((photo) => (
                      <button key={photo.src} type="button" onClick={() => setLightbox(photo)} className="group relative aspect-square overflow-hidden rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition" aria-label={`View photo: ${photo.caption}`}>
                        <Image src={photo.src} alt={photo.caption} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
          <div className="mt-10 text-center">
            <a href="#quote" className="inline-block bg-[#FFAB00] hover:bg-amber-500 text-black px-8 py-3.5 rounded-full font-semibold transition shadow-sm">Start a bundled quote →</a>
          </div>
        </div>
      </section>

      <DrywallTextures onOpen={setLightbox} />

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setLightbox(null)} className="absolute -top-10 right-0 text-white text-3xl font-bold">x</button>
            <div className="relative w-full aspect-[4/3]">
              <Image src={lightbox.src} alt={lightbox.caption} fill sizes="(max-width: 768px) 100vw, 48rem" className="object-contain rounded-2xl" priority />
            </div>
            <p className="mt-3 text-center text-white text-sm opacity-80">{lightbox.caption}</p>
          </div>
        </div>
      )}

      <section id="about" className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-[#1A1A1A]">
            <span className="text-[#0056B3]">D</span>
            <span className="text-[#FFAB00]">E</span>
            <span className="text-[#424242]">P</span>{' '}
            about us
          </h2>
          <div className="max-w-4xl mx-auto text-center text-[#424242] space-y-4">
            <p>Home-smart repairs for Chandler, Gilbert, southwest Mesa, south Scottsdale and nearby East Valley: drywall, electrical, and plumbing handled by one tradesperson.</p>
            <p>The goal is simple. The patch matches. The outlet is safe. The leak is gone. You should not see the repair when it is done.</p>
            <p>You deal directly with the person doing the work, so the schedule stays clear, the communication stays simple, and bundled repairs get finished in one visit instead of three callbacks.</p>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#0056B3]/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2 text-[#1A1A1A]"><span className="text-[#0056B3]">D</span>rywall</h3>
              <p className="text-sm text-[#424242]">Seamless repairs to expert installations — a finish that matches your home's interior.</p>
            </div>
            <div className="bg-white border border-[#FFAB00]/25 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2 text-[#1A1A1A]"><span className="text-[#FFAB00]">E</span>lectrical</h3>
              <p className="text-sm text-[#424242]">Safe, efficient power — lighting upgrades, smart-home work, wiring, and troubleshooting. The electrified E means your home stays connected and current.</p>
            </div>
            <div className="bg-white border border-[#424242]/20 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-2 text-[#1A1A1A]"><span className="text-[#424242]">P</span>lumbing</h3>
              <p className="text-sm text-[#424242]">Reliable water flow for your home's vital systems — from minor leaks to fixture installations.</p>
            </div>
          </div>
          <div className="max-w-4xl mx-auto text-center text-[#424242] mt-8 space-y-4">
            <p>When a job needs more than one trade, DEP can handle the leak, the outlet, and the drywall patch in the same stop. That is what Power Pair and Triple Play are built for.</p>
            <p className="font-semibold text-[#1A1A1A]">Fair pricing. Clean work. Done right the first time.</p>
            <p>Call <a href="tel:6025981988" className="font-semibold text-[#0056B3] hover:underline">602-598-1988</a> and email <a href="mailto:info@dephomerepair.com" className="font-semibold text-[#0056B3] hover:underline">info@dephomerepair.com</a></p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:6025981988" className="inline-block bg-[#0056B3] hover:bg-[#00448F] text-white px-6 py-3 rounded-full font-semibold transition">Call 602-598-1988</a>
              <a href="mailto:info@dephomerepair.com" className="inline-block border border-[#0056B3]/30 hover:border-[#0056B3] text-[#0056B3] px-6 py-3 rounded-full font-semibold transition">Email info@dephomerepair.com</a>
            </div>
            <div className="text-sm text-[#1A1A1A] font-medium">Not a licensed contractor.</div>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-3 text-[#1A1A1A]">What Clients Say</h2>
          <p className="text-center text-[#424242] mb-2">Reviews from our TaskRabbit customers.</p>
          <p className="text-center mb-10 sm:mb-12">
            <a href={TASKRABBIT_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#005683] underline underline-offset-2 hover:text-[#00448F]">
              4.6★ from 21 reviews on TaskRabbit
            </a>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={`${t.name}-${t.date}`} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="flex gap-1 mb-4 text-[#FFAB00]" role="img" aria-label={`${t.rating} out of 5 stars`}>{Array.from({ length: t.rating }).map((_, j) => <span key={j} aria-hidden="true">★</span>)}</div>
                <p className="text-[#424242] mb-5 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <div className="font-semibold text-[#1A1A1A]">{t.name} · via TaskRabbit</div>
                <div className="text-sm text-gray-600">{t.task} · {t.date}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
