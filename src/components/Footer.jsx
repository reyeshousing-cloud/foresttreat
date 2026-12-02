import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, IceCreamCone, Instagram } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppOrderUrl } from '../data/menuData';
import { MeltedDripDivider } from './MeltedDripDivider';

function TikTokIcon({ className = 'w-4 h-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function Footer() {
  const quickOrderUrl = buildWhatsAppOrderUrl(
    'Hello Forest Treats & Scoops! I would love to order some ice cream today.'
  );

  return (
    <footer className="mt-auto">
      <MeltedDripDivider
        topColor="#FFFCEB"
        bottomColor="#350719"
        accentWaveColor="#F7A6BC"
      />

      <div className="bg-[#350719] text-[#FFFCEB] pt-10 pb-12 px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12">
            {/* Brand Column */}
            <div className="lg:col-span-5 space-y-4">
              <Link to="/" className="inline-flex items-center gap-2.5 text-[#FFFCEB]">
                <IceCreamCone className="w-7 h-7 text-[#F7A6BC]" />
                <span className="font-display-condensed not-italic text-3xl tracking-tight">
                  Forest Treats &amp; Scoops
                </span>
              </Link>
              <p className="text-sm text-[#FFFCEB]/80 leading-relaxed max-w-md">
                Scoop up pure happiness right beside Lekki Conservation Center. Handcrafted
                scoops, tropical sorbets, decadent sundaes, and thick milkshakes made to brighten
                every Lagos day.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={quickOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#FFE52B] text-[#350719] text-xs font-extrabold inline-flex items-center gap-2 hover:bg-[#F7A6BC] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Order on WhatsApp
                </a>

                <a
                  href={BRAND_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-white/10 text-[#F7A6BC] flex items-center justify-center hover:bg-[#F7A6BC] hover:text-[#350719] transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>

                <a
                  href={BRAND_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="w-10 h-10 rounded-full bg-white/10 text-[#BCE8D9] flex items-center justify-center hover:bg-[#BCE8D9] hover:text-[#350719] transition-colors"
                >
                  <TikTokIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#F7A6BC]">
                Explore
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="text-[#FFFCEB]/85 hover:text-[#FFE52B] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-[#FFFCEB]/85 hover:text-[#FFE52B] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/menu"
                    className="text-[#FFFCEB]/85 hover:text-[#FFE52B] transition-colors"
                  >
                    Ice Cream Menu
                  </Link>
                </li>
                <li>
                  <Link
                    to="/story"
                    className="text-[#FFFCEB]/85 hover:text-[#FFE52B] transition-colors"
                  >
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-[#FFFCEB]/85 hover:text-[#FFE52B] transition-colors"
                  >
                    Contact &amp; Directions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-4 space-y-3.5">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#BCE8D9]">
                Visit &amp; Order
              </h3>
              <div className="space-y-3 text-sm text-[#FFFCEB]/85">
                <a
                  href={BRAND_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#FFE52B] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#FFC5B4] shrink-0 mt-0.5" />
                  <span>{BRAND_INFO.address}</span>
                </a>

                <a
                  href={BRAND_INFO.phoneLink}
                  className="flex items-center gap-2.5 hover:text-[#FFE52B] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FFE52B] shrink-0" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>

                <div className="pt-1 text-xs text-[#FFFCEB]/65 space-y-1">
                  <p>Instagram: {BRAND_INFO.instagramHandle}</p>
                  <p>TikTok: {BRAND_INFO.tiktokHandle}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FFFCEB]/60">
            <p>© {new Date().getFullYear()} Forest Treats &amp; Scoops. All rights reserved.</p>
            <p>Lekki Conservation Center · Lagos, Nigeria</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
