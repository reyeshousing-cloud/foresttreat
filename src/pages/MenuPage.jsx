import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { ProductCard } from '../components/ProductCard';

export function MenuPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState(initialSearch);

  useEffect(() => {
    const paramSearch = searchParams.get('search') || '';
    setSearchTerm(paramSearch);
  }, [searchParams]);

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    if (value.trim()) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  };

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchTerm.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Header & Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#490D25]/12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#490D25]/65">
              Forest Treats &amp; Scoops Menu
            </p>
            <h1 className="font-display-condensed uppercase text-5xl sm:text-6xl lg:text-7xl text-[#350719] leading-[0.9] mt-1">
              IRRESISTIBLE SCOOPS &amp; TREATS
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#490D25]/80 max-w-xl">
              Tap &ldquo;Order Now&rdquo; on any flavour to send your order directly on WhatsApp, or
              add multiple treats to your scoop tray.
            </p>
          </div>

          <div className="w-full lg:w-80 relative">
            <Search className="w-4 h-4 text-[#490D25]/55 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Filter flavours (e.g. chocolate, mango)"
              aria-label="Search menu flavours"
              className="w-full pl-11 pr-10 py-3 rounded-full bg-white border border-[#490D25]/15 text-sm font-medium text-[#350719] placeholder:text-[#490D25]/45 focus:outline-none focus:border-[#490D25] shadow-sm"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#FFFCEB] text-[#490D25] flex items-center justify-center hover:bg-[#F7A6BC]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto py-6 no-scrollbar">
          {MENU_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all ${
                  active
                    ? 'bg-[#490D25] text-[#FFE52B] shadow-md'
                    : 'bg-white text-[#490D25] border border-[#490D25]/12 hover:bg-[#F7A6BC]/45'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#490D25]/60 mb-6">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'treat' : 'treats'} · Sample
          prices shown in Nigerian Naira (₦), easily editable for daily store updates.
        </p>

        {/* Product Grid */}
        {filteredItems.length === 0 ? (
          <div className="rounded-[32px] bg-white border border-[#490D25]/10 p-12 text-center">
            <h2 className="text-xl font-extrabold text-[#350719]">No matching treats found</h2>
            <p className="text-sm text-[#490D25]/70 mt-2">
              Try clearing your filter or browsing all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                handleSearchChange('');
              }}
              className="mt-5 px-6 py-3 rounded-full bg-[#490D25] text-[#FFFCEB] text-sm font-bold hover:bg-[#FFE52B] hover:text-[#350719] transition-colors"
            >
              Show All Treats
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item, idx) => (
              <ProductCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
