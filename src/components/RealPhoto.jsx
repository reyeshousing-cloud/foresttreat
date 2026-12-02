import { REAL_PHOTOS } from '../data/menuData';

/**
 * Renders the user-provided Forest Treats & Scoops photographs with precise
 * aspect-ratio cropping so mobile screenshot borders and UI bars stay hidden.
 */
const PHOTO_PRESETS = {
  kioskFront: {
    src: REAL_PHOTOS.kioskFront,
    alt: 'Forest Treats & Scoops kiosk at Lekki Conservation Center serving Gelato Ice Cream, Candy Floss, and Popcorn',
    imgClass: 'object-cover object-[50%_43%] scale-[1.03]',
  },
  proposalMoment: {
    src: REAL_PHOTOS.proposalMoment,
    alt: 'Joyful team and engagement celebration moment at Forest Treats & Scoops under the Lekki trees',
    imgClass: 'object-cover object-[44%_25%]',
  },
  missNigeriaVisit: {
    src: REAL_PHOTOS.missNigeriaVisit,
    alt: 'Miss Nigeria contestants enjoying ice cream cones in front of the Forest Treats & Scoops stand',
    imgClass: 'object-cover object-[50%_46.5%]',
  },
};

export function RealPhoto({ variant, className = '' }) {
  const preset = PHOTO_PRESETS[variant];
  if (!preset) return null;

  return (
    <img
      src={preset.src}
      alt={preset.alt}
      referrerPolicy="no-referrer"
      className={`w-full h-full ${preset.imgClass} ${className}`}
    />
  );
}
