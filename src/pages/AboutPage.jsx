import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart, MapPin, Smile } from 'lucide-react';
import { BRAND_INFO, FEATURE_IMAGES } from '../data/menuData';
import { RealPhoto } from '../components/RealPhoto';

const PILLARS = [
  {
    title: 'Creamy Artisanal Texture',
    description:
      'Slow-churned batches crafted for velvety richness that holds its lush creaminess even on sunny Lagos afternoons.',
    bg: 'bg-[#F7A6BC]/25',
    icon: Heart,
  },
  {
    title: 'Playful Tropical & Classic Flavours',
    description:
      'From Madagascar vanilla bean and Belgian fudge to vibrant mango, coconut, and hibiscus berry twists.',
    bg: 'bg-[#BCE8D9]/40',
    icon: Smile,
  },
  {
    title: 'A Sweet Stop in Lekki',
    description:
      'Steps away from the green canopy at Lekki Conservation Center — welcoming families, friends, and adventure seekers.',
    bg: 'bg-[#FFC5B4]/35',
    icon: MapPin,
  },
];

export function AboutPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px] space-y-16">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
              About Forest Treats &amp; Scoops
            </p>
            <h1 className="font-display-condensed uppercase text-5xl sm:text-6xl lg:text-7xl text-[#350719] leading-[0.9] mt-2 text-balance">
              A LITTLE SCOOP OF HAPPINESS
            </h1>
            <p className="mt-6 text-base sm:text-lg text-[#490D25]/85 leading-relaxed">
              At Forest Treats &amp; Scoops, we believe every moment deserves something sweet.
              We&apos;re passionate about bringing people together through delicious, creamy and
              unforgettable ice cream experiences.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#490D25]/75 leading-relaxed">
              Whether you are cooling off after walking the canopy trail at Lekki Conservation Center
              or celebrating a weekend outing with loved ones, every waffle cone, sundae, and
              thickshake is scooped generously with warmth and Nigerian hospitality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/story"
                className="px-7 py-3.5 rounded-full bg-[#490D25] text-[#FFFCEB] text-sm font-extrabold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors inline-flex items-center gap-2"
              >
                Discover Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/menu"
                className="px-7 py-3.5 rounded-full bg-[#F7A6BC] text-[#350719] text-sm font-extrabold hover:bg-[#FFE52B] transition-colors"
              >
                Explore Our Menu
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative rounded-[36px] overflow-hidden min-h-[320px] sm:min-h-[420px] shadow-[0_20px_50px_rgba(73,13,37,0.12)]">
            <img
              src={FEATURE_IMAGES.specialPlatter}
              alt="Assorted colourful scoops, waffle cones, and sundaes by Forest Treats & Scoops"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>
        </section>

        {/* Three Craft Pillars */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className={`rounded-[30px] p-7 sm:p-8 ${pillar.bg} border border-[#490D25]/10`}
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#490D25] text-[#FFE52B] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-extrabold text-[#350719]">{pillar.title}</h2>
                  <p className="mt-2.5 text-sm text-[#490D25]/80 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Real Kiosk Showcase */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-[36px] bg-white p-6 sm:p-10 border border-[#490D25]/10 shadow-sm">
          <div className="lg:col-span-5 aspect-[4/5] w-full rounded-[26px] overflow-hidden shadow-md">
            <RealPhoto variant="kioskFront" />
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center lg:pl-6">
            <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/60">
              Our Physical Counter in Lagos
            </p>
            <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl text-[#350719] mt-2">
              Scooped Fresh at Our Lekki Stand
            </h2>
            <p className="mt-4 text-base text-[#490D25]/80 leading-relaxed">
              Spot our signature colourful booth right at {BRAND_INFO.address} Alongside our creamy
              gelato ice cream scoops, sundaes, and thickshakes, you can also grab freshly spun
              candy floss and warm buttered popcorn on the spot.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#490D25] text-[#FFFCEB] text-sm font-bold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors"
              >
                Visit Us in Lekki
              </Link>
              <Link
                to="/menu"
                className="px-6 py-3 rounded-full bg-[#F7A6BC]/45 text-[#350719] text-sm font-bold hover:bg-[#FFE52B] transition-colors"
              >
                Browse Flavours
              </Link>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
