import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, User, Store } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isSellerRoute = location.pathname.startsWith('/seller');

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
                  <Link to="/marketplace" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">Shop</Link>
                  <Link to="/marketplace" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">Categories</Link>
                  <Link to="/marketplace" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">Curations</Link>
                </>
              ) : (
                <>
                  <Link to="/seller/dashboard" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">Dashboard</Link>
                  <Link to="/seller/insights" className="text-charcoal-800 hover:text-plum-700 font-medium transition-colors">Insights</Link>
                </>
              )}
            </div>
          </div>

          {/* Right Icons */}
          <div className="hidden md:flex items-center justify-end space-x-6">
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
                  Sell with us
                </Link>
              </>
            ) : (
              <>
                <button className="text-charcoal-800 hover:text-plum-700 transition-colors">
                  <User className="w-5 h-5" />
                </button>
                <Link to="/" className="text-sm font-medium text-charcoal-800 hover:text-plum-700 transition-colors">
                  Switch to Buying
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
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
