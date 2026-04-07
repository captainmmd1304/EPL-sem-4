import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-charcoal-900 border-t border-charcoal-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
          
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                Boutique<span className="text-gold-500">Kart</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              {t('footer.tagline')}
            </p>
            <div className="flex space-x-5 mt-8">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <span className="sr-only">Instagram</span>
                <span className="w-5 h-5 font-bold">IG</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <span className="sr-only">Facebook</span>
                <span className="w-5 h-5 font-bold">FB</span>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <span className="sr-only">Twitter</span>
                <span className="w-5 h-5 font-bold">TW</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-4">{t('footer.shop')}</h3>
            <ul className="space-y-4">
              <li><Link to="/marketplace" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.allCategories')}</Link></li>
              <li><Link to="/marketplace" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.ethnicWear')}</Link></li>
              <li><Link to="/marketplace" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.jewelry')}</Link></li>
              <li><Link to="/marketplace" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.homeDecor')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-4">{t('footer.sell')}</h3>
            <ul className="space-y-4">
              <li><Link to="/seller/onboarding" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.openBoutique')}</Link></li>
              <li><Link to="/seller/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.sellerDashboard')}</Link></li>
              <li><Link to="/seller/insights" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.sellerHandbook')}</Link></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.communityForum')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-wider text-white uppercase mb-4">{t('footer.support')}</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.helpCenter')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.shippingReturns')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.trustSafety')}</a></li>
              <li><a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{t('footer.codPolicy')}</a></li>
              <li>
                <a href="mailto:hello@boutiquekart.in" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mt-2">
                  <Mail className="w-4 h-4" />
                  hello@boutiquekart.in
                </a>
              </li>
            </ul>
            <div className="mt-5 rounded-xl border border-charcoal-700 bg-charcoal-800/50 p-3 text-xs text-gray-400 space-y-1">
              <p className="font-semibold text-gray-300">{t('footer.codPolicy')}</p>
              <p>{t('footer.codPolicyLine1')}</p>
              <p>{t('footer.codPolicyLine2')}</p>
              <p>{t('footer.codPolicyLine3')}</p>
            </div>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-charcoal-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} BoutiqueKart India. {t('footer.rightsReserved')}
          </p>
          <div className="flex space-x-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">{t('footer.privacyPolicy')}</a>
            <a href="#" className="hover:text-white transition-colors">{t('footer.termsOfService')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
