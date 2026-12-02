import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BRAND_INFO, FEATURE_IMAGES, buildWhatsAppOrderUrl } from '../data/menuData';
import { RealPhoto } from '../components/RealPhoto';

export function StoryPage() {
  const storyWhatsAppUrl = buildWhatsAppOrderUrl(
    'Hello Forest Treats & Scoops! I just read your story and would love to visit or order.'
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px] space-y-16">
        {/* Editorial Header */}
        <section className="text-center max-w-4xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
            Our Story · Lekki, Lagos
          </p>
          <h1 className="font-display-condensed uppercase text-5xl sm:text-6xl lg:text-8xl text-[#350719] leading-[0.88] mt-3 text-balance">
            SWEET MOMENTS BY THE FOREST CANOPY
          </h1>
          <p className="mt-6 text-base sm:text-lg text-[#490D25]/85 leading-relaxed max-w-2xl mx-auto">
            Born beside the lush greenery of Lekki Conservation Center, Forest Treats &amp; Scoops
            started with a joyful dream: crafting a colourful oasis where Lagosians and travellers
            pause for creamy, unforgettable scoops.
          </p>
        </section>

        {/* Feature Image + Intro Story */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 relative rounded-[36px] overflow-hidden min-h-[320px] sm:min-h-[440px] shadow-[0_18px_46px_rgba(73,13,37,0.12)]">
            <img
              src={FEATURE_IMAGES.tropicalFruity}
              alt="Tropical mango, hibiscus berry, and coconut ice cream scoops in crisp waffle bowls"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          </div>

          <div className="lg:col-span-5 rounded-[36px] bg-[#490D25] text-[#FFFCEB] p-8 sm:p-10 flex flex-col justify-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FFE52B]">
              Chapter 01 · The Inspiration
            </span>
            <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl text-[#FFFCEB] leading-[0.94] mt-3">
              Where Nature Meets Sweet Indulgence
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#FFFCEB]/85 leading-relaxed">
              Every day at Km 19, Lekki-Epe Expressway, guests step out from the shade of towering
              trees into the cheerful warmth of Lagos sunshine. We wanted a treat that felt just as
              vibrant and refreshing as that breeze.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#FFFCEB]/85 leading-relaxed">
              That is how our menu came to life — pairing lush tropical flavours like Lagos mango
              and hibiscus berry with rich Belgian chocolate fudge and classic vanilla bean.
            </p>
          </div>
        </section>

        {/* Brand Philosophy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-[32px] bg-white p-8 sm:p-10 border border-[#490D25]/10 shadow-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-[#490D25]/60">
              Our Philosophy
            </span>
            <h2 className="font-display-condensed uppercase text-3xl sm:text-4xl text-[#350719] mt-2">
              Generous Scoops, Zero Shortcuts
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#490D25]/80 leading-relaxed">
              Great ice cream is more than dessert — it is laughter shared over dripping waffle
              cones, birthday treats with friends, and quiet moments of joy. We whip every swirl
              and thickshake with care so the first spoonful tastes just as dreamy as the last.
            </p>
          </div>

          <div className="rounded-[32px] bg-[#FFC5B4]/35 p-8 sm:p-10 border border-[#490D25]/10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
              Celebrating Sweet Moments
            </span>
            <h2 className="font-display-condensed uppercase text-3xl sm:text-4xl text-[#350719] mt-2">
              Made for Friends, Families &amp; Milestones
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#490D25]/80 leading-relaxed">
              From Miss Nigeria visits and surprise proposals to weekend nature dates along the
              Lekki-Epe corridor, Forest Treats &amp; Scoops is proud to be part of thousands of
              smiling Lagos memories.
            </p>
          </div>
        </section>

        {/* Real Community & Milestone Gallery */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
              Captured at Our Stand
            </p>
            <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl text-[#350719] mt-1">
              Celebrating Real Moments Together
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 rounded-[30px] bg-white p-4 border border-[#490D25]/10 shadow-sm flex flex-col">
              <div className="flex-1 min-h-[260px] aspect-video w-full rounded-[22px] overflow-hidden">
                <RealPhoto variant="missNigeriaVisit" />
              </div>
              <div className="pt-4 px-2">
                <h3 className="text-lg font-extrabold text-[#350719]">
                  Miss Nigeria Delegates Visiting Forest Treats &amp; Scoops
                </h3>
                <p className="text-sm text-[#490D25]/75 mt-1">
                  Pageant queens enjoying freshly scooped strawberry and vanilla cones right in
                  front of our Lekki booth.
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[30px] bg-white p-4 border border-[#490D25]/10 shadow-sm flex flex-col">
              <div className="aspect-square w-full rounded-[22px] overflow-hidden">
                <RealPhoto variant="proposalMoment" />
              </div>
              <div className="pt-4 px-2">
                <h3 className="text-lg font-extrabold text-[#350719]">
                  &ldquo;She Said Yes!&rdquo; Under the Forest Canopy
                </h3>
                <p className="text-sm text-[#490D25]/75 mt-1">
                  Joyful engagements, warm smiles, and our crew cheering on unforgettable moments.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="rounded-[36px] bg-[#F7A6BC]/35 border border-[#490D25]/10 p-8 sm:p-12 text-center">
          <h2 className="font-display-condensed uppercase text-4xl sm:text-5xl text-[#350719]">
            Ready for Your Next Sweet Memory?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#490D25]/85 max-w-xl mx-auto">
            Visit us at {BRAND_INFO.address} or place a quick order straight to WhatsApp.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/menu"
              className="px-7 py-3.5 rounded-full bg-[#490D25] text-[#FFFCEB] text-sm font-extrabold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors inline-flex items-center gap-2"
            >
              Explore Our Menu
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={storyWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-[#FFE52B] text-[#350719] text-sm font-extrabold hover:bg-[#490D25] hover:text-[#FFFCEB] transition-colors inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </div>
    </motion.div>
  );
}
