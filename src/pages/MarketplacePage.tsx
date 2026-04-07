import { useState } from 'react';
import { Search, ChevronDown, SlidersHorizontal, Heart, ShoppingBag } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const PRODUCTS = [
  {
    id: 1,
    name: "Banarasi Silk Lehenga",
    boutique: "Aanya Boutique",
    price: "₹12,499",
    image: "https://images.unsplash.com/photo-1617251137884-f135eccf6942?auto=format&fit=crop&w=600&q=80",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Handwoven Cotton Kurta Set",
    boutique: "The Loom Story",
    price: "₹3,999",
    image: "https://images.unsplash.com/photo-1595777457583-95e059f581ce?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    name: "Kundan Choker Necklace",
    boutique: "Meenakari Jewels",
    price: "₹8,500",
    image: "https://images.unsplash.com/photo-1599643478514-4a520239b5fa?auto=format&fit=crop&w=600&q=80",
    badge: "Only 1 left",
  },
  {
    id: 4,
    name: "Chikankari Anarkali Suit",
    boutique: "Nazakat Lucknow",
    price: "₹7,200",
    image: "https://images.unsplash.com/photo-1583391733958-d25e07fac04f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    name: "Block Print Maxi Dress",
    boutique: "Jaipur Diaries",
    price: "₹2,499",
    image: "https://images.unsplash.com/photo-1585468274952-66591eb14165?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    name: "Zardozi Work Potli Bag",
    boutique: "Crafted India",
    price: "₹1,800",
    image: "https://images.unsplash.com/photo-1605733513597-a8f8341084e6?auto=format&fit=crop&w=600&q=80",
  }
];

const MarketplacePage = () => {
  const { t } = useTranslation();
  const categoryKeys = ['all', 'sarees', 'lehengas', 'kurtaSets', 'jewelry', 'accessories'];
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="bg-ivory-100 min-h-screen pb-20">
      
      {/* Search & Header */}
      <div className="bg-white border-b border-plum-100 py-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-heading font-bold text-plum-900 mb-2 tracking-tight">{t('marketplace.title')}</h1>
              <p className="text-charcoal-800 text-lg">{t('marketplace.subtitle')}</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-3 py-1.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-green-700">{t('marketplace.codBadge')}</span>
                <span className="text-xs text-green-900 font-medium">{t('marketplace.paymentModeValue')}</span>
              </div>
            </div>
            
            <div className="w-full md:w-[450px] relative">
                <input 
                  type="text" 
                  placeholder={t('marketplace.searchPlaceholder')}
                  className="w-full pl-12 pr-4 py-4 rounded-full border border-gray-200 bg-gray-50/50 hover:bg-white focus:bg-white focus:border-plum-500 focus:ring-4 focus:ring-plum-500/10 outline-none transition-all duration-300 shadow-sm"
                />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Categories */}
          <div className="flex overflow-x-auto hide-scrollbar gap-4 mt-8 pb-2">
            {categoryKeys.map((categoryKey) => (
              <button 
                key={categoryKey}
                onClick={() => setActiveCategory(categoryKey)}
                className={`flex-shrink-0 px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === categoryKey
                    ? 'bg-plum-900 text-white' 
                    : 'bg-white border border-gray-200 text-charcoal-800 hover:border-plum-300 hover:text-plum-900'
                }`}
              >
                {categoryKey === 'jewelry' ? t('footer.jewelry') : t(`marketplace.${categoryKey}`)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-28 h-fit">
            <div className="bg-white p-6 rounded-2xl border border-plum-50 shadow-sm">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                <h3 className="font-heading font-semibold text-lg flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4" /> {t('marketplace.filters')}
                </h3>
                <button className="text-xs text-plum-700 font-medium hover:underline">{t('marketplace.clearAll')}</button>
              </div>

              {/* Filter Section */}
              <div className="mb-6">
                <h4 className="text-sm font-bold text-charcoal-900 mb-4 flex justify-between items-center cursor-pointer">
                  {t('marketplace.priceRange')} <ChevronDown className="w-4 h-4" />
                </h4>
                <div className="space-y-3">
                  {[t('marketplace.under2k'), t('marketplace.between2to5'), t('marketplace.between5to10'), t('marketplace.over10')].map((price, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-plum-600 focus:ring-plum-500" />
                      <span className="text-sm text-charcoal-800 group-hover:text-plum-900 transition-colors">{price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-sm font-bold text-charcoal-900 mb-4 flex justify-between items-center cursor-pointer">
                  {t('marketplace.craftMaterial')} <ChevronDown className="w-4 h-4" />
                </h4>
                <div className="space-y-3">
                  {['Banarasi Silk', 'Chikankari', 'Block Print', 'Cotton', 'Zari Work'].map((material, i) => (
                    <label key={i} className="flex items-center gap-3 cursor-pointer group">
                      <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-plum-600 focus:ring-plum-500" />
                      <span className="text-sm text-charcoal-800 group-hover:text-plum-900 transition-colors">{material}</span>
                    </label>
                  ))}
                </div>
              </div>

            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <p className="text-sm text-charcoal-800">{t('marketplace.showingResults')} <span className="font-bold">243</span> {t('marketplace.results')}</p>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">{t('marketplace.sortBy')}</span>
                <select className="text-sm font-medium bg-transparent outline-none cursor-pointer focus:ring-0 text-plum-900">
                  <option>{t('marketplace.recommended')}</option>
                  <option>{t('marketplace.newest')}</option>
                  <option>{t('marketplace.lowToHigh')}</option>
                  <option>{t('marketplace.highToLow')}</option>
                </select>
              </div>
            </div>
            <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <p className="text-sm font-semibold text-green-900">{t('marketplace.paymentModeLabel')}: {t('marketplace.paymentModeValue')}</p>
              <p className="text-xs text-green-700">{t('marketplace.codLimitNote')}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.map((product) => (
                <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-plum-50 hover:shadow-xl hover:border-plum-200 transition-all duration-300">
                  <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.badge && (
                      <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold tracking-wide text-plum-900 shadow-sm">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute left-4 bottom-4 bg-green-600/90 text-white px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wide shadow-sm">
                      {t('marketplace.codBadge')}
                    </span>
                    <button className="absolute top-4 right-4 bg-white p-2 rounded-full text-gray-400 hover:text-rose-500 hover:bg-rose-50 shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-200">
                      <Heart className="w-5 h-5" />
                    </button>
                    {/* Quick Add Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/50 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center">
                      <button className="bg-white/90 backdrop-blur-md text-plum-900 font-semibold px-6 py-2 rounded-full w-full flex items-center justify-center gap-2 hover:bg-white transition-colors text-sm">
                        <ShoppingBag className="w-4 h-4" /> {t('marketplace.quickAdd')}
                      </button>
                    </div>
                  </div>
                  <div className="p-5 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-gray-500 hover:text-plum-700 cursor-pointer transition-colors">{product.boutique}</p>
                        <p className="font-heading font-bold text-plum-900 text-lg">{product.price}</p>
                      </div>
                      <h3 className="font-medium text-charcoal-800 line-clamp-2 leading-snug">{product.name}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination / Load More */}
            <div className="mt-12 flex justify-center">
              <button className="btn-secondary">
                {t('marketplace.loadMore')}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MarketplacePage;
