import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { FEATURE_IMAGES, HERO_IMAGE, MENU_ITEMS } from '../data/menuData';
import { ProductCard } from '../components/ProductCard';
import { RealPhoto } from '../components/RealPhoto';

const FEATURED_IDS = ['forest-pastel-swirl', 'royal-fudge-sundae', 'tropical-mango-bliss'];

export function HomePage() {
  const featuredItems = MENU_ITEMS.filter((item) => FEATURED_IDS.includes(item.id));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* HERO SECTION — Inspired directly by the Zoice editorial composition */}
      <section className="relative overflow-hidden bg-[#FFFCEB] pt-8 sm:pt-12 lg:pt-14">
        {/* Subtle decorative ice cream spoon silhouette on left edge (echoing reference) */}
        <svg
          viewBox="0 0 260 420"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="hidden md:block absolute -left-10 top-6 w-48 lg:w-64 opacity-[0.13] pointer-events-none select-none -rotate-12"
          aria-hidden="true"
        >
          <path
            d="M42 18 L142 186 C158 178, 185 186, 202 212 C222 244, 212 292, 182 312 C152 332, 112 314, 96 282 C84 256, 92 224, 108 206 L10 38 Z"
            fill="#C7B69E"
          />
        </svg>

        {/* Upper-Middle Oversized Headline & Subtitle */}
        <div className="relative z-20 mx-auto max-w-[1160px] px-4 sm:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-display-condensed uppercase text-[#350719] text-[clamp(3.15rem,8.4vw,7.4rem)] leading-[0.88] tracking-tight text-balance mx-auto max-w-4xl"
          >
            &ldquo;SCOOP UP SOME
            <br />
            SWEETNESS!&rdquo;
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 sm:mt-6 mx-auto max-w-xl text-sm sm:text-base font-medium text-[#490D25]/90 leading-relaxed"
          >
            Life is sweeter with a scoop of happiness. Discover irresistible flavours, creamy
            goodness and unforgettable treats made to brighten your day.
          </motion.p>

          {/* Mobile Primary CTA (visible cleanly above hero image on small viewports) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-6 flex justify-center lg:hidden"
          >
            <Link
              to="/menu"
              className="px-8 py-3.5 rounded-full bg-[#490D25] text-[#FFE52B] text-sm font-extrabold tracking-wide shadow-[0_12px_28px_rgba(53,7,25,0.28)] hover:bg-[#F7A6BC] hover:text-[#350719] transition-all inline-flex items-center gap-2 whitespace-nowrap"
            >
              EXPLORE OUR MENU
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        {/* Full-Bleed Dramatic Melted Wave + Giant 3D Swirl Cone Composition */}
        <div className="relative mt-4 sm:mt-2 lg:-mt-8 w-full">
          {/* Top seamless fade into #FFFCEB */}
          <div
            className="absolute inset-x-0 top-0 h-16 sm:h-24 bg-gradient-to-b from-[#FFFCEB] to-transparent z-10 pointer-events-none"
            aria-hidden="true"
          />

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative mx-auto max-w-[1600px]"
          >
            <img
              src={HERO_IMAGE}
              alt="Forest Treats & Scoops giant pastel swirl waffle cone surrounded by flowing melted strawberry, vanilla, mint, and chocolate ice cream waves"
              referrerPolicy="no-referrer"
              className="w-full h-[300px] sm:h-[430px] md:h-[520px] lg:h-[600px] object-cover object-bottom select-none"
            />
          </motion.div>

          {/* Overlapping Desktop CTA Button anchored over lower-right waffle cone area (like reference "Shop Now") */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.28 }}
            className="hidden lg:block absolute bottom-14 xl:bottom-20 right-[12%] xl:right-[15%] z-20"
          >
            <Link
              to="/menu"
              className="group px-9 py-4 rounded-full bg-[#490D25] text-[#FFE52B] text-sm font-extrabold tracking-wider shadow-[0_16px_38px_rgba(53,7,25,0.38)] hover:bg-[#FFE52B] hover:text-[#350719] hover:scale-105 transition-all duration-200 inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              EXPLORE OUR MENU
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Decorative Bottom Melted Drip Edge Transition */}
          <svg
            viewBox="0 0 1440 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative z-20 -mt-12 sm:-mt-16 w-full h-14 sm:h-20 block pointer-events-none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M0 36 C120 72, 230 14, 340 42 C450 68, 520 82, 600 44 C680 8, 760 76, 860 58 C960 40, 1060 12, 1160 52 C1260 90, 1340 24, 1440 42 L1440 86 L0 86 Z"
              fill="#FFFCEB"
            />
          </svg>
        </div>
      </section>

      {/* FEATURED SIGNATURE SCOOPS */}
      <section className="py-14 sm:py-20 px-4 sm:px-8 lg:px-12 bg-[#FFFCEB]">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
                Handcrafted in Lagos
              </p>
              <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl lg:text-6xl text-[#350719] mt-1">
                Crave-Worthy Favourites
              </h2>
            </div>

            <Link
              to="/menu"
              className="px-6 py-3 rounded-full bg-[#F7A6BC] text-[#350719] text-sm font-extrabold hover:bg-[#FFE52B] transition-colors inline-flex items-center gap-2 self-start md:self-auto whitespace-nowrap"
            >
              View Full Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {featuredItems.map((item, idx) => (
              <ProductCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION — "A LITTLE SCOOP OF HAPPINESS" */}
      <section className="py-12 sm:py-16 px-4 sm:px-8 lg:px-12 bg-[#FFFCEB]">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch rounded-[36px] bg-white p-6 sm:p-10 lg:p-12 border border-[#490D25]/10 shadow-[0_18px_48px_rgba(73,13,37,0.07)]">
            <div className="lg:col-span-6 relative rounded-[28px] overflow-hidden min-h-[280px] sm:min-h-[380px]">
              <img
                src={FEATURE_IMAGES.strawberryVanilla}
                alt="Three colourful scoops of strawberry, vanilla bean, and mint ice cream in a crisp waffle cone"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute lg:inset-0 hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center py-2 lg:py-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#490D25]/70">
                <Sparkles className="w-4 h-4 text-[#F7A6BC]" />
                <span>About Forest Treats &amp; Scoops</span>
              </div>

              <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl lg:text-6xl text-[#350719] leading-[0.94] mt-3 text-balance">
                A LITTLE SCOOP OF HAPPINESS
              </h2>

              <p className="mt-5 text-base sm:text-lg text-[#490D25]/85 leading-relaxed">
                At Forest Treats &amp; Scoops, we believe every moment deserves something sweet.
                We&apos;re passionate about bringing people together through delicious, creamy and
                unforgettable ice cream experiences.
              </p>

              <p className="mt-4 text-sm text-[#490D25]/70 leading-relaxed">
                Find our vibrant ice cream bar right by Lekki Conservation Center along the
                Lekki-Epe Expressway — your sweetest stop in Lagos for cones, sundaes, and cold
                milkshakes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/story"
                  className="px-7 py-3.5 rounded-full bg-[#490D25] text-[#FFFCEB] text-sm font-extrabold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                >
                  Discover Our Story
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/about"
                  className="px-6 py-3.5 rounded-full bg-[#BCE8D9]/60 text-[#350719] text-sm font-bold hover:bg-[#F7A6BC] transition-colors whitespace-nowrap"
                >
                  More About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL MOMENTS AT LEKKI CONSERVATION CENTER */}
      <section className="py-12 sm:py-18 px-4 sm:px-8 lg:px-12 bg-[#FFFCEB]">
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
                Live From Lekki Conservation Center
              </p>
              <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl lg:text-6xl text-[#350719] mt-1">
                Real Smiles, Real Scoops
              </h2>
            </div>

            <Link
              to="/contact"
              className="px-6 py-3 rounded-full bg-[#FFE52B] text-[#350719] text-sm font-extrabold hover:bg-[#490D25] hover:text-[#FFFCEB] transition-colors inline-flex items-center gap-2 self-start md:self-auto whitespace-nowrap"
            >
              <MapPin className="w-4 h-4" />
              Visit Our Stand
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Real Kiosk Front */}
            <div className="lg:col-span-5 rounded-[30px] bg-white p-4 border border-[#490D25]/10 shadow-sm flex flex-col">
              <div className="aspect-[4/5] w-full rounded-[22px] overflow-hidden bg-[#FFFCEB]">
                <RealPhoto variant="kioskFront" />
              </div>
              <div className="pt-4 px-2 pb-1">
                <h3 className="text-lg font-extrabold text-[#350719]">
                  Our Colourful Stand in Lekki
                </h3>
                <p className="text-sm text-[#490D25]/75 mt-1">
                  Serving rich gelato ice cream, spun candy floss, and fresh popcorn right at Km 19,
                  Lekki-Epe Expressway.
                </p>
              </div>
            </div>

            {/* Right Column: Miss Nigeria Visit + Proposal Celebration */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="rounded-[30px] bg-white p-4 border border-[#490D25]/10 shadow-sm">
                <div className="aspect-video w-full rounded-[22px] overflow-hidden bg-[#FFFCEB]">
                  <RealPhoto variant="missNigeriaVisit" />
                </div>
                <div className="pt-4 px-2 pb-1">
                  <h3 className="text-lg font-extrabold text-[#350719]">
                    Miss Nigeria Contestants Stopping By
                  </h3>
                  <p className="text-sm text-[#490D25]/75 mt-1">
                    Cooling off with signature pink strawberry and vanilla cones right in front of
                    our booth.
                  </p>
                </div>
              </div>

              <div className="flex-1 rounded-[30px] bg-[#490D25] text-[#FFFCEB] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center shadow-md">
                <div className="sm:col-span-5 aspect-square w-full rounded-[20px] overflow-hidden">
                  <RealPhoto variant="proposalMoment" />
                </div>
                <div className="sm:col-span-7 px-2 py-1 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#FFE52B]">
                    Unforgettable Memories
                  </p>
                  <h3 className="font-display-condensed uppercase text-3xl sm:text-4xl text-[#FFFCEB] leading-[0.95]">
                    Love &amp; Proposals Under the Trees
                  </h3>
                  <p className="text-sm text-[#FFFCEB]/85 leading-relaxed">
                    From joyful &ldquo;She Said Yes!&rdquo; surprises to weekend family treats, our
                    team brings warmth and celebration to every visit.
                  </p>
                  <Link
                    to="/story"
                    className="inline-flex items-center gap-2 text-xs font-extrabold text-[#F7A6BC] hover:text-[#FFE52B] transition-colors pt-1"
                  >
                    Read Our Story <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

