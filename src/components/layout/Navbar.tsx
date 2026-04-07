import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, User, Store } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LANGUAGE_OPTIONS = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिंदी' },
  { code: 'mr', label: 'मराठी' },
];

const Navbar = () => {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith('/seller');
  const { t, i18n } = useTranslation();

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-plum-100 shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-heading font-bold text-2xl tracking-tight text-plum-900">
                Boutique<span className="text-gold-500">Kart</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex flex-1 items-center justify-center px-8">
            <div className="flex space-x-8">
              {!isSellerRoute ? (
                <>
                  <Link to="/marketplace" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">{t('navbar.shop')}</Link>
                  <Link to="/marketplace" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">{t('navbar.categories')}</Link>
                  <Link to="/marketplace" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">{t('navbar.curations')}</Link>
                </>
              ) : (
                <>
                  <Link to="/seller/dashboard" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">{t('navbar.dashboard')}</Link>
                  <Link to="/seller/insights" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">{t('navbar.insights')}</Link>
                </>
              )}
            </div>
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center justify-end space-x-6">
            <div className="inline-flex items-center rounded-full border border-plum-100 bg-white p-1">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  aria-label={`${t('common.languageLabel')} ${option.label}`}
                  onClick={() => i18n.changeLanguage(option.code)}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-colors ${
                    i18n.language === option.code
                      ? 'bg-plum-900 text-white'
                      : 'text-charcoal-700 hover:text-plum-800'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {!isSellerRoute ? (
              <>
                <button className="text-charcoal-800 hover:text-plum-700 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
                <button className="text-charcoal-800 hover:text-plum-700 transition-colors">
                  <User className="w-5 h-5" />
                </button>
                <button className="text-charcoal-800 hover:text-plum-700 transition-colors relative">
                  <ShoppingBag className="w-5 h-5" />
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                    2
                  </span>
                </button>
                <Link to="/seller/onboarding" className="ml-4 inline-flex items-center gap-2 text-sm font-semibold text-white bg-plum-900 px-6 py-2.5 rounded-full hover:bg-plum-800 transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                  <Store className="w-4 h-4" />
                  {t('navbar.sellWithUs')}
                </Link>
              </>
            ) : (
              <>
                <button className="text-charcoal-800 hover:text-plum-700 transition-colors">
                  <User className="w-5 h-5" />
                </button>
                <Link to="/" className="text-sm font-medium text-charcoal-800 hover:text-plum-700 transition-colors">
                  {t('navbar.switchToBuying')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <div className="inline-flex items-center rounded-full border border-plum-100 bg-white p-1">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => i18n.changeLanguage(option.code)}
                  className={`px-2 py-1 text-[10px] font-semibold rounded-full transition-colors ${
                    i18n.language === option.code
                      ? 'bg-plum-900 text-white'
                      : 'text-charcoal-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button className="text-charcoal-800 hover:text-plum-700">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
