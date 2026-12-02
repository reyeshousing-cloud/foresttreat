import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Plus, IceCreamCone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildSingleItemWhatsAppUrl, formatNaira } from '../data/menuData';

export function ProductCard({ item, index = 0 }) {
  const [imgError, setImgError] = useState(false);
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const favorited = isFavorite(item.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group flex flex-col rounded-[28px] bg-white border border-[#490D25]/10 shadow-[0_10px_28px_rgba(73,13,37,0.06)] hover:shadow-[0_18px_40px_rgba(73,13,37,0.12)] transition-all duration-300 overflow-hidden"
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFFCEB]">
        {!imgError ? (
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
            style={{
              background: `linear-gradient(135deg, ${item.accent}40 0%, #FFFCEB 100%)`,
            }}
          >
            <IceCreamCone className="w-12 h-12 text-[#490D25] mb-2" />
            <span className="text-sm font-bold text-[#350719]">{item.name}</span>
          </div>
        )}

        {/* Favourite Toggle */}
        <button
          type="button"
          onClick={() => toggleFavorite(item)}
          aria-label={favorited ? `Remove ${item.name} from favourites` : `Save ${item.name}`}
          className={`absolute top-3.5 right-3.5 w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all shadow-sm ${
            favorited
              ? 'bg-[#F7A6BC] text-[#350719] scale-105'
              : 'bg-[#FFFCEB]/90 text-[#490D25] hover:bg-[#FFE52B]'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#490D25]/65">
          <span>{item.category}</span>
          {item.tag && (
            <>
              <span aria-hidden="true">·</span>
              <span>{item.tag}</span>
            </>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-3 mt-1.5">
          <h3 className="text-lg font-extrabold text-[#350719] leading-snug">{item.name}</h3>
          <span className="text-base font-extrabold text-[#490D25] tabular-nums shrink-0">
            {formatNaira(item.price)}
          </span>
        </div>

        <p className="text-sm text-[#490D25]/75 leading-relaxed mt-2 flex-1">
          {item.description}
        </p>

        {/* Actions */}
        <div className="flex items-center gap-2.5 mt-5 pt-4 border-t border-[#490D25]/8">
          <button
            type="button"
            onClick={() => addToCart(item)}
            className="px-4 py-2.5 rounded-full bg-[#FFC5B4]/45 text-[#350719] text-xs font-bold hover:bg-[#FFE52B] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add to Tray
          </button>

          <a
            href={buildSingleItemWhatsAppUrl(item)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2.5 rounded-full bg-[#490D25] text-[#FFFCEB] text-xs font-bold hover:bg-[#F7A6BC] hover:text-[#350719] transition-colors inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Order Now
          </a>
        </div>
      </div>
    </motion.article>
  );
}
