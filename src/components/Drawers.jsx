import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Search,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MENU_ITEMS, formatNaira } from '../data/menuData';

export function Drawers() {
  const {
    cart,
    favorites,
    totalPrice,
    isCartOpen,
    setIsCartOpen,
    isFavoritesOpen,
    setIsFavoritesOpen,
    isSearchOpen,
    setIsSearchOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleFavorite,
    getCartWhatsAppUrl,
    toastMessage,
  } = useStore();

  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const searchResults = query.trim()
    ? MENU_ITEMS.filter(
        (item) =>
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()) ||
          item.description.toLowerCase().includes(query.toLowerCase())
      )
    : MENU_ITEMS.slice(0, 6);

  const handleGoToMenuSearch = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/menu?search=${encodeURIComponent(query.trim())}`);
  };

  return (
    <>
      {/* Subtle Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-[#350719] text-[#FFFCEB] text-sm font-semibold shadow-xl border border-[#F7A6BC]/40 whitespace-nowrap"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#350719]/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-[#FFFCEB] text-[#350719] shadow-2xl border border-[#490D25]/15 overflow-hidden"
            >
              <form
                onSubmit={handleGoToMenuSearch}
                className="flex items-center gap-3 px-5 py-4 border-b border-[#490D25]/10 bg-white/70"
              >
                <Search className="w-5 h-5 text-[#490D25] shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search strawberry, fudge sundae, milkshake, mango..."
                  className="w-full bg-transparent text-base font-medium text-[#350719] placeholder:text-[#490D25]/45 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="w-9 h-9 rounded-full bg-[#490D25]/10 text-[#490D25] flex items-center justify-center hover:bg-[#F7A6BC] transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>

              <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center justify-between px-1 pb-1">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#490D25]/60">
                    {query.trim() ? `Matching Treats (${searchResults.length})` : 'Popular Treats'}
                  </span>
                  <button
                    type="button"
                    onClick={handleGoToMenuSearch}
                    className="text-xs font-bold text-[#490D25] hover:text-[#350719] inline-flex items-center gap-1"
                  >
                    View all on Menu <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {searchResults.length === 0 ? (
                  <div className="py-10 text-center text-[#490D25]/70 text-sm">
                    No flavours matched &ldquo;{query}&rdquo;. Try chocolate, mango, strawberry, or
                    milkshake.
                  </div>
                ) : (
                  searchResults.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-white hover:bg-[#FFC5B4]/25 transition-colors border border-[#490D25]/8"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          referrerPolicy="no-referrer"
                          className="w-14 h-14 rounded-xl object-cover shrink-0 bg-[#FFC5B4]/30"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#350719] truncate">{item.name}</p>
                          <p className="text-xs text-[#490D25]/70">
                            {item.category} ·{' '}
                            <span className="font-semibold tabular-nums text-[#350719]">
                              {formatNaira(item.price)}
                            </span>
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item);
                        }}
                        className="px-3.5 py-2 rounded-full bg-[#490D25] text-[#FFFCEB] text-xs font-bold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors whitespace-nowrap shrink-0"
                      >
                        Add to Tray
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Order Tray (Cart) Slide-over Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#350719]/55 backdrop-blur-sm flex justify-end"
            onClick={() => setIsCartOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#FFFCEB] text-[#350719] flex flex-col shadow-2xl"
              aria-label="Scoop Order Tray"
            >
              <div className="flex items-center justify-between px-6 py-5 bg-[#490D25] text-[#FFFCEB]">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#FFE52B]" />
                  <h2 className="font-display-condensed not-italic text-2xl tracking-tight">
                    Your Scoop Tray
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Close tray"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F7A6BC] hover:text-[#350719] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[#F7A6BC]/30 text-[#490D25] flex items-center justify-center mb-4">
                      <ShoppingBag className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-[#350719]">Your tray is empty</h3>
                    <p className="text-sm text-[#490D25]/70 mt-1 max-w-xs">
                      Add scoops, sundaes, or milkshakes from our menu to send a quick WhatsApp order.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigate('/menu');
                      }}
                      className="mt-6 px-6 py-3 rounded-full bg-[#490D25] text-[#FFFCEB] text-sm font-bold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#490D25]/10 shadow-sm"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#350719] truncate">{item.name}</p>
                        <p className="text-xs font-semibold text-[#490D25]/70 tabular-nums mt-0.5">
                          {formatNaira(item.price)} each
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full bg-[#FFFCEB] border border-[#490D25]/20 flex items-center justify-center hover:bg-[#F7A6BC]"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-sm font-bold tabular-nums w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-7 h-7 rounded-full bg-[#FFFCEB] border border-[#490D25]/20 flex items-center justify-center hover:bg-[#F7A6BC]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="text-sm font-extrabold text-[#350719] tabular-nums">
                          {formatNaira(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#490D25]/45 hover:text-[#490D25] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-[#490D25]/10 bg-white space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#490D25]/75">Estimated Subtotal</span>
                    <span className="text-xl font-extrabold text-[#350719] tabular-nums">
                      {formatNaira(totalPrice)}
                    </span>
                  </div>
                  <a
                    href={getCartWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-6 rounded-full bg-[#490D25] text-[#FFFCEB] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#FFE52B] hover:text-[#350719] transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="w-full text-xs font-semibold text-[#490D25]/60 hover:text-[#490D25] py-1"
                  >
                    Clear Tray
                  </button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Saved Flavours (Favourites) Drawer */}
      <AnimatePresence>
        {isFavoritesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#350719]/55 backdrop-blur-sm flex justify-end"
            onClick={() => setIsFavoritesOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md h-full bg-[#FFFCEB] text-[#350719] flex flex-col shadow-2xl"
              aria-label="Saved Flavours"
            >
              <div className="flex items-center justify-between px-6 py-5 bg-[#490D25] text-[#FFFCEB]">
                <div className="flex items-center gap-2.5">
                  <Heart className="w-5 h-5 text-[#F7A6BC] fill-current" />
                  <h2 className="font-display-condensed not-italic text-2xl tracking-tight">
                    Saved Flavours
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsFavoritesOpen(false)}
                  aria-label="Close saved flavours"
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F7A6BC] hover:text-[#350719] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {favorites.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-[#F7A6BC]/30 text-[#490D25] flex items-center justify-center mb-4">
                      <Heart className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-bold text-[#350719]">No saved scoops yet</h3>
                    <p className="text-sm text-[#490D25]/70 mt-1 max-w-xs">
                      Tap the heart on any ice cream, sundae, or milkshake to keep your favourites handy.
                    </p>
                  </div>
                ) : (
                  favorites.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#490D25]/10 shadow-sm"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-[#350719] truncate">{item.name}</p>
                        <p className="text-xs font-semibold text-[#490D25]/70 tabular-nums">
                          {formatNaira(item.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => addToCart(item)}
                            className="px-3 py-1 rounded-full bg-[#490D25] text-[#FFFCEB] text-xs font-bold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors"
                          >
                            Add to Tray
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(item)}
                            className="text-xs font-semibold text-[#490D25]/60 hover:text-[#490D25]"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
