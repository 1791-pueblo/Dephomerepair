export type Trade = 'drywall' | 'electrical' | 'plumbing';
export type Bundle = 'single' | 'power-pair' | 'triple-play';
export type ProjectType = 'sequence' | 'before-after' | 'single';

export type ProjectPhoto = {
  src: string;
  caption: string;
};

export type ProjectVideo = {
  src: string;
  poster: string;
  caption: string;
};

export type PortfolioProject = {
  id: string;
  title: string;
  tag: string;
  trades: Trade[];
  bundle: Bundle;
  type: ProjectType;
  description: string;
  quoteHint?: string;
  photos: ProjectPhoto[];
  supportPhotos?: ProjectPhoto[];
  /** Optional short clip shown as one extra slide after the photos. Loads only when tapped. */
  video?: ProjectVideo;
};

export const tradeCardProjects: Record<
  Trade,
  { type: ProjectType; photos: ProjectPhoto[] }
> = {
  drywall: {
    type: 'sequence',
    photos: [],
  },
  electrical: {
    type: 'sequence',
    photos: [],
  },
  plumbing: {
    type: 'sequence',
    photos: [],
  },
};

/** Bathroom order locked to Jason's numbering. Slot 1 is the current start frame until a preconstruction photo is added.
 *  The former slot 4 (outlet close-up with a burned-in text overlay, a hand, and a speed square) was removed Dec 17, 2026. */
export const portfolioProjects: PortfolioProject[] = [
  {
    id: 'bathroom-pony-wall-vanity',
    title: 'Bathroom Renovation — Pony Wall Vanity',
    tag: 'Drywall + Electrical + Plumbing',
    trades: ['drywall', 'electrical', 'plumbing'],
    bundle: 'triple-play',
    type: 'sequence',
    quoteHint: 'Bathroom remodel / vanity — Triple Play',
    description:
      'Before, during, and after on a bathroom rebuild where drywall, electrical, and plumbing all had to line up cleanly. One tradesperson handled the wet-wall rebuild, outlet work, access patching, and vanity finish in sequence, which is exactly what Triple Play is for.',
    photos: [
      {
        src: 'https://lh3.googleusercontent.com/d/1HxZMIpEU5uW9epRSZk4Fz1NJVKDfK8w1',
        caption: 'Before: the bathroom as it was when we took the job, with the drywall already torn out.',
      },
      {
        src: 'https://lh3.googleusercontent.com/d/1gYfPUl8WzmyvebtzpEnpwOuZ5rQW8kZF',
        caption: 'During: R-TECH foam set in the wall assembly to help the bathroom stays protected before finishes go back on.',
      },
      {
        src: 'https://lh3.googleusercontent.com/d/1s7HqrapOAOqJ9rYSMz_qoTHRK6k4i8-9',
        caption: 'During: the vanity alcove is taking shape so the new layout lands square without calling back three different trades.',
      },
      {
        src: 'https://lh3.googleusercontent.com/d/19sl-8DeW3HqVh9xyU8QwTNHxCs6PDH-k',
        caption: 'During: framing and board are brought back to square so the vanity install has solid, straight backing.',
      },
      {
        src: 'https://lh3.googleusercontent.com/d/1cwj5ptwl17krEnI6_m_70sD_Rh43tGWc',
        caption: 'During: mud work and access patching close up the repair after the plumbing and electrical changes are finished.',
      },
      {
        src: 'https://lh3.googleusercontent.com/d/1BrECGoz9k6pblvXUktneRYrsv5p61Zrx',
        caption: 'During: the drywall is back up on the pony wall and vanity wall, with the plumbing stub-outs still exposed before trim-out.',
      },
      {
        src: 'https://lh3.googleusercontent.com/d/1ey_nDScbtzFrE_zOYyWl5cBW7ybxSXPX',
        caption: 'After: finished vanity in place with the drywall, electrical, and plumbing handled in one project. Triple Play is 15% off labor when all three trades are booked together.',
      },
    ],
  },
  {
    id: 'closet-conversion-barn-doors',
    title: 'Closet Conversion with Barn Doors',
    tag: 'Drywall',
    trades: ['drywall'],
    bundle: 'single',
    type: 'sequence',
    description:
      'We opened up this closet, added framing support, and finished the drywall around the new opening before the barn doors went on. The result is a clean, finished closet with easier access.',
    photos: [
      { src: '/gallery/closet-02-framing.jpg', caption: 'During: framing support and wall build-out set the opening before drywall goes back on.' },
      { src: '/gallery/closet-03-progress.jpg', caption: 'During: drywall progress locks in the new opening so the finished lines stay straight.' },
      { src: '/gallery/closet-04-near-finished.jpg', caption: 'During: near-finished drywall and trim prep get the closet ready for the last hardware step.' },
      { src: 'https://lh3.googleusercontent.com/d/1ghRaxirml0DRqZdjsl5MijDlCYOvo9Ze', caption: 'After: inside the finished closet, with shelving and the hanging rod in place.' },
      { src: 'https://lh3.googleusercontent.com/d/1M2nFdvqDSvse3lf4b952WMtLjvtiEGzy', caption: 'After: doors are on the track and the new opening is working the way it should.' },
      { src: 'https://lh3.googleusercontent.com/d/10NrJsC_RBY4TFNucrnzhssgWDiJlZq-i', caption: 'After: doors hung open to show the finished access. If you also want closet lighting or an outlet, that can be a Power Pair at 10% off labor.' },
    ],
    video: {
      src: '/gallery/closet-barn-doors.mp4',
      poster: '/gallery/closet-barn-doors-poster.jpg',
      caption: 'Video: this closet conversion from start to the finished barn doors.',
    },
  },
  {
    id: 'tub-wall-corner-close-in',
    title: 'Tub Wall Corner Close-In',
    tag: 'Drywall',
    trades: ['drywall'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Tub wall drywall repair',
    description:
      'The corner at the tub fixture line had opened up and needed a real drywall close-in, not a smear of caulk. The joint was rebuilt, taped, and textured so the repair disappears into the rest of the bath. Texture is included on drywall repairs.',
    photos: [
      {
        src: '/gallery/tub-wall-01-before.jpg',
        caption: 'Before: the wall next to the tub had failed, with peeling texture and an open hole at the corner.',
      },
      {
        src: 'https://lh3.googleusercontent.com/pw/AP1GczOgMo6G8i-JAmd5ws-aGvSQtf8EJtEKT5C4hhueuSfXMgIqElPP-YC4uAs1EjYLh4hPWx9cpPPIP5CwyZC475LgXC1flY-z9rMkvDZ-XOqkDBv1qQI=w1600',
        caption: 'Before: the corner had opened up at the fixture line and needed a proper drywall close-in, not a smear of caulk.',
      },
      {
        src: 'https://lh3.googleusercontent.com/pw/AP1GczPYyPOd_7Q485A503lHD_6uFaofGtJYXV0VgmnZQkzg6nZ4JzWqyGxmQKFkK3Th65O7_c6CHljEzSXNK8NkXEwvl6iLi0X3VFV5mQJO3ig_KakAx_o=w1600',
        caption: 'During: the joint gets rebuilt and taped so the corner stays tight against the wet area.',
      },
      {
        src: '/gallery/tub-wall-04-after.jpg',
        caption: 'After: the patch is blended into the texture. The mud was still drying when we took this photo, which is why the outline shows.',
      },
    ],
  },
  {
    id: 'rangehood-protected-power',
    title: 'Rangehood, Recessed Lights + Ceiling Fan',
    tag: 'Electrical',
    trades: ['electrical'],
    bundle: 'single',
    type: 'sequence',
    description:
      'Rangehood swap with matching recessed lights, plus a new ceiling fan with a light kit on the same visit. Power for the hood came off a GFCI-protected circuit and stayed on a receptacle in the soffit so the manufacturer warranty stays intact — hardwiring would have voided it.',
    photos: [
      { src: '/gallery/rangehood-01-rough-opening.jpg', caption: 'Before: ceiling opened and the rough opening cut for the new hood.' },
      { src: '/gallery/electrical-romex-wall.jpg', caption: 'During: 12-gauge Romex from a 20A GFCI puts the new hood on protected power, run neatly through the wall before it closes.' },
      { src: '/gallery/rangehood-soffit-wire.jpg', caption: 'During: the receptacle stays accessible through the LED cut-out so the hood remains plugged in and under warranty.' },
      { src: '/gallery/rangehood-02-finished.jpg', caption: 'After: Ancona rangehood and matching recessed lights — clean lines, quiet power.' },
      { src: '/gallery/rangehood-03-ceiling-fan.jpg', caption: 'After: a new ceiling fan with a light kit, installed as part of the same job.' },
    ],
  },
  {
    id: 'hose-bib-leak-repair',
    title: 'Hose Bib Replacement',
    tag: 'Plumbing',
    trades: ['plumbing'],
    bundle: 'single',
    type: 'sequence',
    description:
      'We replaced a corroded outdoor hose bib with a new brass hose bib.',
    photos: [
      { src: '/gallery/hosebib-01-before.jpg', caption: 'Before: outdoor hose bib eaten up by corrosion and ready to fail.' },
      { src: '/gallery/hosebib-01b-during.jpg', caption: 'During: the old hose bib removed, leaving the copper pipe ready for the new one to be soldered on.' },
      { src: '/gallery/hosebib-02-after.jpg', caption: 'After: new brass hose bib, tight and ready for another decade of use.' },
    ],
  },
  {
    id: 'under-cabinet-led-lighting',
    title: 'Under-Cabinet LED Lighting',
    tag: 'Electrical',
    trades: ['electrical'],
    bundle: 'single',
    type: 'sequence',
    description:
      'Kitchen task lighting from the same electrical work as fixture upgrades. Low-voltage LED strip under the cabinets for even light on the counter. Add a missing outlet in the same stop and it becomes a Power Pair.',
    photos: [
      { src: 'https://lh3.googleusercontent.com/d/1lNkLzndirReZtVZ8ye0UwBjuKSM6ilAe', caption: 'Night view: low-voltage LED strip under the cabinets illuminates the wall and counter area with even cool-white light.' },
      { src: 'https://lh3.googleusercontent.com/d/11m1L-moDA0k7tWeatLmUIlQ-UCTo_eoo', caption: 'Daytime view: under-cabinet LED lighting installed along the cabinet underside, ready to provide task light on the counter without extra ceiling cans.' },
    ],
  },
  {
    id: 'led-disc-upgrade',
    title: 'Wall Lantern to LED Disc Upgrade',
    tag: 'Electrical',
    trades: ['electrical'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Light fixture upgrade',
    description:
      'We replaced an older lantern-style wall fixture with a low-profile white LED disc light. It is a simple swap that gives the wall a cleaner look, shown here off and on.',
    photos: [
      { src: '/gallery/led-disc-01-before.jpg', caption: 'Before: the old lantern-style wall fixture on the textured wall.' },
      { src: '/gallery/led-disc-02-after.jpg', caption: 'After: the new low-profile LED disc light installed in its place.' },
      { src: '/gallery/led-disc-03-after-lit.jpg', caption: 'After: the LED disc light turned on.' },
    ],
  },
  {
    id: 'bathroom-exhaust-fan-upgrade',
    title: 'Bathroom Exhaust Fan Upgrade',
    tag: 'Electrical',
    trades: ['electrical'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Exhaust fan upgrade',
    description:
      'We upgraded two exhaust fans on this job. We removed the old fans and installed new exhaust fans in the same ceiling openings.',
    photos: [
      { src: '/gallery/exhaust-fan-01-before.jpg', caption: 'Before: the ceiling opened up with the old fan out and the duct and wiring exposed.' },
      { src: '/gallery/exhaust-fan-02-after.jpg', caption: 'After: the new exhaust fan installed, with the patch around the grille ready for the finish.' },
      { src: '/gallery/exhaust-fan-03-after-second.jpg', caption: 'After: a second exhaust fan we upgraded on the same job, finished and in place.' },
    ],
  },
  {
    id: 'water-heater-element-replacement',
    title: 'Water Heater Heating Element Replacement',
    tag: 'Electrical',
    trades: ['electrical'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Water heater repair',
    description:
      'A failed water-heater element can look simple until you open it up. This sequence shows the old element out, the failure confirmed, and the new element installed so hot water is restored without swapping the whole heater.',
    photos: [
      { src: 'https://lh3.googleusercontent.com/d/1WKZrcTa9Nu6loVudX6HBba7beAgLC-OI', caption: 'During: the heating element is removed so the failed part can be checked instead of guessing.' },
      { src: 'https://lh3.googleusercontent.com/d/1kkU3uqYr2XPCBXqtAk1c-l5Qgy-RZfee', caption: 'During: failed element out of the tank, confirming why the heater was not keeping up.' },
      { src: '/gallery/water-heater-element-installed.jpg', caption: 'After: new heating element installed and the repair ready to bring hot water back.' },
    ],
  },
  {
    id: 'kitchen-lighting-rewire-outlet',
    title: 'Kitchen Lighting Rewire and New Outlet',
    tag: 'Drywall + Electrical',
    trades: ['drywall', 'electrical'],
    bundle: 'power-pair',
    type: 'sequence',
    quoteHint: 'Kitchen lighting + outlet',
    description:
      'This kitchen update needed both electrical work and drywall cleanup: switch-box changes, patching around the bullnose, new recessed and pendant lighting, and a new receptacle. One visit handled the rewire and the wall repair so the finish looked intentional, not patched together.',
    photos: [
      { src: 'https://lh3.googleusercontent.com/d/1ystlTeGwAvyBmNtttuRMU4WX3SfwNjgk', caption: 'Before: the recessed lights and pendants all on one switch, while bullnose drywall patching and a new switch box get the wall ready for the rework.' },
      { src: 'https://lh3.googleusercontent.com/d/1xGsLMqyL0Es7EB53xtxgGGghj5U846zg', caption: 'After: recessed lights and pendants land on separate switches so the kitchen works better day to day.' },
      { src: '/gallery/kitchen-pendant-after.jpg', caption: 'After: the pendant over the counter is on, part of the kitchen lighting rewire we finished in one visit.' },
      { src: 'https://lh3.googleusercontent.com/d/1ncSDRQJyoM6ROtbuJOKFrBDHPIylJl9T', caption: 'After: the new outlet we installed at the end of the kitchen peninsula, fed by new wire run from an existing receptacle in the peninsula side wall. Drywall plus electrical in one stop is a Power Pair at 10% off labor.' },
    ],
  },
  {
    id: 'outdoor-gfci-block-wall',
    title: 'Outdoor GFCI on a Block Wall',
    tag: 'Electrical',
    trades: ['electrical'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Outdoor GFCI install',
    description:
      'We added a new outdoor GFCI receptacle on a block wall, running power from the load side of an existing GFCI on the other side of the wall.',
    photos: [
      { src: '/gallery/outdoor-gfci-01-during.jpg', caption: 'During: wiring the new GFCI into its weatherproof box, with power brought through from the existing GFCI on the other side of the wall.' },
      { src: '/gallery/outdoor-gfci-02-testing.jpg', caption: 'Testing: checking the new GFCI with an outlet tester before closing it up.' },
      { src: '/gallery/outdoor-gfci-03-after.jpg', caption: 'After: the new GFCI installed in its weatherproof box on the block wall.' },
    ],
  },
  {
    id: 'bullnose-corner-wall-dent-repair',
    title: 'Bullnose Corner and Wall Dent Repair',
    tag: 'Drywall',
    trades: ['drywall'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Bullnose corner and wall repair',
    description:
      'We repaired a damaged bullnose corner and a dent in the wall beside it.',
    photos: [
      { src: '/gallery/bullnose-corner-01-before.jpg', caption: 'Before: the bullnose corner broken open, with the corner bead exposed and a crack running up the texture.' },
      { src: '/gallery/bullnose-corner-02-before-dent.jpg', caption: 'Before: a dent in the wall face next to the corner.' },
      { src: '/gallery/bullnose-corner-03-after.jpg', caption: 'After: the corner and wall repaired and finished, with the baseboard back in place.' },
    ],
  },
  {
    id: 'plumber-cutout-patch',
    title: 'Drywall Patch After a Plumbing Repair',
    tag: 'Drywall',
    trades: ['drywall'],
    bundle: 'single',
    type: 'before-after',
    quoteHint: 'Drywall patch',
    description:
      "A plumber had cut an opening in the wall to replace the toilet's angle stop. We patched the opening and matched the texture.",
    photos: [
      { src: '/gallery/plumber-cutout-patch-01-before.jpg', caption: "Before: the opening left in the wall behind the toilet after a plumber replaced the angle stop." },
      { src: '/gallery/plumber-cutout-patch-02-after.jpg', caption: 'After: the opening patched and textured, with the angle stop and supply line still in place. The mud was still drying when we took this photo, which is why the patch shows darker.' },
    ],
  },
  {
    id: 'drywall-remediation',
    title: 'Drywall Remediation',
    tag: 'Drywall',
    trades: ['drywall'],
    bundle: 'single',
    type: 'sequence',
    quoteHint: 'Drywall remediation',
    description:
      'Someone else had already torn out the damaged drywall before we arrived. We dried the area out and hung new drywall. Texture wasn\'t part of our scope.',
    photos: [
      { src: 'https://lh3.googleusercontent.com/d/1-s17Oqnwb5-AVoeMutDDhZUs2nncHzFd', caption: 'Before: the damaged drywall had already been torn out by someone else when we arrived. We dried the area out with the blower shown here.' },
      { src: 'https://lh3.googleusercontent.com/d/1itrQ_ThctFshyAIEcg1UqQTMYg-j2W8D', caption: 'During: the framing and block wall still open, before the new drywall went up.' },
      { src: 'https://lh3.googleusercontent.com/d/1VPfwnAtLVBt-CA5tTHzhRTHaN2GAEkK0', caption: 'After: new drywall hung beside the double doors with textured glass panels. Texture wasn\'t part of our scope.' },
    ],
  },
];
