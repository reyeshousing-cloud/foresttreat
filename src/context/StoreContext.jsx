import { createContext, useContext, useEffect, useState } from 'react';
import { buildWhatsAppOrderUrl, formatNaira } from '../data/menuData';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('fts_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('fts_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('fts_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('fts_favorites', JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const showToast = (msg) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    showToast(`Added ${item.name} to your scoop tray`);
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleFavorite = (item) => {
    setFavorites((prev) => {
      const exists = prev.some((entry) => entry.id === item.id);
      if (exists) {
        showToast(`Removed ${item.name} from favourites`);
        return prev.filter((entry) => entry.id !== item.id);
      }
      showToast(`Saved ${item.name} to favourites`);
      return [...prev, item];
    });
  };

  const isFavorite = (id) => favorites.some((entry) => entry.id === id);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getCartWhatsAppUrl = () => {
    const lines = cart.map(
      (item) => `• ${item.quantity}x ${item.name} (${formatNaira(item.price * item.quantity)})`
    );
    const message = `Hello Forest Treats & Scoops! I would like to order:\n\n${lines.join(
      '\n'
    )}\n\nEstimated Total: ${formatNaira(totalPrice)}\n\nPlease confirm availability!`;
    return buildWhatsAppOrderUrl(message);
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        favorites,
        totalItems,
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
        isFavorite,
        getCartWhatsAppUrl,
        toastMessage,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
