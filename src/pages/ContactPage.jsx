import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MapPin,
  MessageCircle,
  Instagram,
  ExternalLink,
  Send,
} from 'lucide-react';
import { BRAND_INFO, buildWhatsAppOrderUrl } from '../data/menuData';
import { RealPhoto } from '../components/RealPhoto';

function TikTokIcon({ className = 'w-5 h-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export function ContactPage() {
  const [customerName, setCustomerName] = useState('');
  const [treatRequest, setTreatRequest] = useState('');

  const directWhatsAppUrl = buildWhatsAppOrderUrl(
    'Hello Forest Treats & Scoops! I would like to place an ice cream order.'
  );

  const handleCustomMessage = (e) => {
    e.preventDefault();
    const namePart = customerName.trim() ? `My name is ${customerName.trim()}. ` : '';
    const treatPart = treatRequest.trim()
      ? `Order / Inquiry: ${treatRequest.trim()}`
      : 'I would like to place an order or ask about flavours.';
    const url = buildWhatsAppOrderUrl(`Hello Forest Treats & Scoops! ${namePart}${treatPart}`);
    window.location.assign(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px] space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
            Contact &amp; Location
          </p>
          <h1 className="font-display-condensed uppercase text-5xl sm:text-6xl lg:text-7xl text-[#350719] leading-[0.9] mt-2">
            COME SCOOP WITH US IN LEKKI
          </h1>
          <p className="mt-4 text-base text-[#490D25]/85 leading-relaxed">
            Craving a double scoop, thickshake, or party platter? Call us, drop by our counter at
            Lekki Conservation Center, or order straight on WhatsApp.
          </p>
        </div>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone */}
          <a
            href={BRAND_INFO.phoneLink}
            className="group rounded-[28px] bg-white p-6 border border-[#490D25]/10 shadow-sm hover:shadow-md transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FFE52B] text-[#350719] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <Phone className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#490D25]/60">
              Call / Phone
            </p>
            <p className="text-lg font-extrabold text-[#350719] mt-1 tabular-nums">
              {BRAND_INFO.phoneDisplay}
            </p>
            <p className="text-xs text-[#490D25]/70 mt-1">Tap to call directly</p>
          </a>

          {/* WhatsApp */}
          <a
            href={directWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[28px] bg-[#490D25] text-[#FFFCEB] p-6 shadow-md hover:bg-[#350719] transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#FFE52B] text-[#350719] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <MessageCircle className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#F7A6BC]">
              WhatsApp Ordering
            </p>
            <p className="text-lg font-extrabold text-[#FFFCEB] mt-1 tabular-nums">
              {BRAND_INFO.phoneDisplay}
            </p>
            <p className="text-xs text-[#FFFCEB]/75 mt-1 inline-flex items-center gap-1">
              Open WhatsApp chat <ExternalLink className="w-3 h-3" />
            </p>
          </a>

          {/* Address */}
          <a
            href={BRAND_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-[28px] bg-[#BCE8D9]/45 p-6 border border-[#490D25]/10 hover:bg-[#BCE8D9]/65 transition-all"
          >
            <div className="w-12 h-12 rounded-2xl bg-[#490D25] text-[#FFFCEB] flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
              <MapPin className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#490D25]/65">
              Visit Our Shop
            </p>
            <p className="text-sm font-bold text-[#350719] mt-1 leading-snug">
              {BRAND_INFO.address}
            </p>
          </a>

          {/* Socials */}
          <div className="rounded-[28px] bg-[#F7A6BC]/35 p-6 border border-[#490D25]/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#490D25]/65">
                Follow Our Scoops
              </p>
              <h2 className="text-lg font-extrabold text-[#350719] mt-1">
                {BRAND_INFO.name}
              </h2>
            </div>

            <div className="space-y-2.5 mt-4">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-bold text-[#350719] hover:text-[#490D25]"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span className="truncate">{BRAND_INFO.instagramHandle}</span>
              </a>
              <a
                href={BRAND_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-bold text-[#350719] hover:text-[#490D25]"
              >
                <TikTokIcon className="w-4 h-4 shrink-0" />
                <span className="truncate">{BRAND_INFO.tiktokHandle}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Map Embed + Spot Our Stand + WhatsApp Quick Message Builder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Google Maps Embed */}
          <div className="lg:col-span-5 rounded-[32px] overflow-hidden bg-white border border-[#490D25]/10 shadow-sm flex flex-col">
            <div className="relative flex-1 min-h-[300px] sm:min-h-[360px] bg-[#FFC5B4]/20">
              <iframe
                title="Forest Treats & Scoops Location — Lekki Conservation Center"
                src={BRAND_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full min-h-[300px] border-0"
                allowFullScreen
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <div>
                <p className="text-sm font-extrabold text-[#350719]">{BRAND_INFO.name}</p>
                <p className="text-xs text-[#490D25]/75 mt-0.5">{BRAND_INFO.address}</p>
              </div>
              <a
                href={BRAND_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full bg-[#490D25] text-[#FFFCEB] text-xs font-extrabold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors inline-flex items-center gap-2 whitespace-nowrap self-start sm:self-auto"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Spot Our Kiosk Photo Card */}
          <div className="lg:col-span-3 rounded-[32px] bg-white p-4 border border-[#490D25]/10 shadow-sm flex flex-col justify-between">
            <div className="aspect-[4/5] w-full rounded-[22px] overflow-hidden">
              <RealPhoto variant="kioskFront" />
            </div>
            <div className="pt-4 px-1">
              <p className="text-xs font-bold uppercase tracking-wider text-[#490D25]/60">
                Look For Our Sign
              </p>
              <h2 className="text-base font-extrabold text-[#350719] mt-0.5">
                Spot Our Stand at Lekki
              </h2>
              <p className="text-xs text-[#490D25]/75 mt-1">
                Gelato Ice Cream, Candy Floss &amp; Popcorn right outside the entrance.
              </p>
            </div>
          </div>

          {/* Quick WhatsApp Order Composer */}
          <div className="lg:col-span-4 rounded-[32px] bg-white p-7 sm:p-8 border border-[#490D25]/10 shadow-sm flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#490D25]/60">
                Fast WhatsApp Order
              </span>
              <h2 className="font-display-condensed uppercase text-3xl sm:text-4xl text-[#350719] mt-1">
                Send Us Your Craving
              </h2>
              <p className="text-sm text-[#490D25]/75 mt-2">
                Tell us what flavours, cones, or party platters you would like and send your message
                straight to WhatsApp ({BRAND_INFO.phoneDisplay}).
              </p>

              <form onSubmit={handleCustomMessage} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold text-[#350719] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Chidinma"
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFCEB] border border-[#490D25]/15 text-sm text-[#350719] placeholder:text-[#490D25]/45 focus:outline-none focus:border-[#490D25]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-treat"
                    className="block text-xs font-bold text-[#350719] mb-1.5"
                  >
                    What would you like to order?
                  </label>
                  <textarea
                    id="contact-treat"
                    rows={4}
                    value={treatRequest}
                    onChange={(e) => setTreatRequest(e.target.value)}
                    placeholder="e.g. 2 Forest Pastel Swirl Cones and 1 Pink Berry Milkshake for pickup at Lekki..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#FFFCEB] border border-[#490D25]/15 text-sm text-[#350719] placeholder:text-[#490D25]/45 focus:outline-none focus:border-[#490D25] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-full bg-[#490D25] text-[#FFE52B] text-sm font-extrabold hover:bg-[#F7A6BC] hover:text-[#350719] transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Continue on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
