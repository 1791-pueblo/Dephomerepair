export type TexturePhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type TextureVideo = {
  src: string;
  posterSrc: string;
  label: string;
  /** Tailwind aspect class; defaults to 16/9 in the component */
  aspectClass?: string;
};

export type TextureVariantSample = {
  id: string;
  name: string;
  description: string;
  photos: TexturePhoto[];
  video?: TextureVideo;
};

export type TextureSample = {
  id: string;
  name: string;
  /** Optional short badge, e.g. "Southwest" or "Light" */
  style?: string;
  description: string;
  photos: TexturePhoto[];
  video?: TextureVideo;
  variants?: TextureVariantSample[];
};

/**
 * Wall texture samples for the gallery section (#drywall-textures).
 * Customer copy: one short line per texture. Ratios appear only in Santa Fe names.
 */
export const drywallTextures: TextureSample[] = [
  {
    id: 'santa-fe',
    name: 'Santa Fe',
    description:
      'A mostly flattened finish with skipped pockets. In Arizona this is often asked for as 80/20, 70/30, or 60/40.',
    photos: [],
    video: {
      src: '/gallery/textures/santa-fe-80-20.mp4',
      posterSrc: '/gallery/textures/santa-fe-80-20-poster.jpg',
      label: 'Santa Fe 80/20 texture, slow pan of the wall',
      aspectClass: 'aspect-[960/326]',
    },
    variants: [
      {
        id: 'santa-fe-80-20',
        name: '80/20',
        description: 'The lightest look, with the most smooth wall showing.',
        photos: [
          {
            src: '/gallery/textures/santa-fe-80-20.jpg',
            alt: 'Santa Fe 80/20 wall texture sample',
            caption: 'Santa Fe 80/20: a mostly smooth wall with light skipped pockets.',
          },
          {
            src: '/gallery/textures/santa-fe-80-20-detail.jpg',
            alt: 'Close-up of Santa Fe 80/20 texture',
            caption: 'Santa Fe 80/20 close-up, showing the skipped pockets in the mostly smooth wall.',
          },
        ],
      },
      {
        id: 'santa-fe-70-30',
        name: '70/30',
        description: 'A balanced Santa Fe, with more skipped pockets than 80/20.',
        photos: [
          {
            src: '/gallery/textures/santa-fe-70-30.jpg',
            alt: 'Santa Fe 70/30 wall texture sample',
            caption: 'Santa Fe 70/30: a mostly flattened finish with skipped pockets.',
          },
        ],
      },
      {
        id: 'santa-fe-60-40',
        name: '60/40',
        description: 'The most textured of the three, with wider skipped pockets.',
        video: {
          src: '/gallery/textures/santa-fe-60-40.mp4',
          posterSrc: '/gallery/textures/santa-fe-60-40-poster.jpg',
          label: 'Santa Fe 60/40 texture, close-up pan of the wall',
          aspectClass: 'aspect-[9/20]',
        },
        photos: [
          {
            src: '/gallery/textures/santa-fe-60-40.jpg',
            alt: 'Santa Fe 60/40 wall texture sample',
            caption: 'Santa Fe 60/40: a flatter Santa Fe with wider skipped pockets.',
          },
        ],
      },
    ],
  },
  {
    id: 'skip-trowel',
    name: 'Skip trowel',
    style: 'Southwest',
    description:
      'Flat circles of mud scattered over a smooth wall, from a lighter low plateau to a heavier look.',
    photos: [
      {
        src: '/gallery/textures/skip-trowel.jpg',
        alt: 'Traditional Southwest skip trowel wall texture sample',
        caption: 'Skip trowel: flat circles of mud scattered over a smooth wall.',
      },
      {
        src: '/gallery/textures/skip-trowel-detail.jpg',
        alt: 'Skip trowel texture in side light',
        caption: 'Skip trowel in side light, showing the flat-topped circles.',
      },
    ],
  },
  {
    id: 'knockdown',
    name: 'Knockdown',
    style: 'Light',
    description: 'A sprayed texture flattened into small, even pads.',
    photos: [
      {
        src: '/gallery/textures/knockdown.jpg',
        alt: 'Light knockdown wall texture next to a switch plate',
        caption: 'Light knockdown: small, even flattened pads. This sample is a spray-on knockdown.',
      },
    ],
  },
  {
    id: 'hawk-and-trowel',
    name: 'Hawk and trowel',
    description: 'Short trowel strokes in mixed directions, applied from a hawk.',
    photos: [
      {
        src: '/gallery/textures/hawk-trowel.jpg',
        alt: 'Hawk and trowel wall texture sample',
        caption: 'Hawk and trowel: short trowel strokes in mixed directions.',
      },
      {
        src: '/gallery/textures/hawk-trowel-detail.jpg',
        alt: 'Close view of hawk and trowel texture',
        caption: 'Hawk and trowel up close, showing short overlapping strokes.',
      },
    ],
  },
];
