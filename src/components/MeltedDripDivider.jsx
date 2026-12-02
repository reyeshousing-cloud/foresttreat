import { motion } from 'framer-motion';

export function MeltedDripDivider({
  topColor = '#FFFCEB',
  bottomColor = '#490D25',
  accentWaveColor = '#F7A6BC',
  className = '',
}) {
  return (
    <div
      className={`relative w-full overflow-hidden leading-none select-none pointer-events-none ${className}`}
      style={{ backgroundColor: topColor }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-14 sm:h-20 md:h-24 block"
        preserveAspectRatio="none"
      >
        {/* Soft Strawberry / Pastel Drip Layer behind */}
        <motion.path
          initial={{ y: -4 }}
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          d="M0 32 C120 68, 220 12, 340 44 C440 70, 520 92, 580 56 C640 20, 720 84, 810 68 C900 52, 980 18, 1080 58 C1170 94, 1280 28, 1440 46 L1440 120 L0 120 Z"
          fill={accentWaveColor}
          opacity="0.88"
        />
        {/* Primary Melted Drip Edge */}
        <path
          d="M0 54 C90 54, 115 96, 155 96 C195 96, 210 48, 285 48 C355 48, 370 106, 415 106 C460 106, 470 54, 560 54 C645 54, 675 94, 715 94 C755 94, 775 44, 865 44 C950 44, 975 104, 1020 104 C1065 104, 1085 52, 1170 52 C1255 52, 1285 96, 1325 96 C1365 96, 1390 56, 1440 56 L1440 120 L0 120 Z"
          fill={bottomColor}
        />
      </svg>
    </div>
  );
}
