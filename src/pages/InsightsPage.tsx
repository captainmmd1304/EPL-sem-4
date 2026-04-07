import { Lightbulb, TrendingUp, AlertTriangle, Info, ArrowUpRight, BarChart3, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const InsightsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-plum-900">{t('insights.title')}</h1>
          <p className="text-charcoal-800 mt-2 max-w-2xl">
            {t('insights.subtitle')}
          </p>
        </div>

        {/* High Priority Actions */}
        <h2 className="text-lg font-bold text-charcoal-900 mb-4 px-1">{t('insights.topOpportunities')}</h2>
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          
          <div className="card border-l-4 border-l-gold-500 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-gold-50 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-gold-600" />
                  </div>
                  <h3 className="font-bold text-charcoal-900">{t('insights.stockDemand')}</h3>
                </div>
                <span className="text-xs font-bold text-gold-700 bg-gold-100 px-2 py-1 rounded-full">{t('insights.highImpact')}</span>
              </div>
              <h4 className="text-xl font-heading text-plum-900 mb-2">{t('insights.increaseStock')}</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {t('insights.stockText')}
              </p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-1">{t('insights.whyRecommendation')}</p>
                  <p className="text-sm text-gray-600">{t('insights.stockReason')}</p>
                </div>
              </div>

              <button className="text-plum-700 font-bold text-sm flex items-center hover:text-plum-900 transition-colors">
                {t('insights.viewTrends')} <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

          <div className="card border-l-4 border-l-rose-500 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-rose-50 rounded-lg">
                    <AlertTriangle className="w-5 h-5 text-rose-600" />
                  </div>
                  <h3 className="font-bold text-charcoal-900">{t('insights.pricingOptimization')}</h3>
                </div>
              </div>
              <h4 className="text-xl font-heading text-plum-900 mb-2">{t('insights.adjustPricing')}</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {t('insights.pricingText')}
              </p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-1">{t('insights.whyRecommendation')}</p>
                  <p className="text-sm text-gray-600">{t('insights.pricingReason')}</p>
                </div>
              </div>

              <button className="text-plum-700 font-bold text-sm flex items-center hover:text-plum-900 transition-colors">
                {t('insights.editPrices')} <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

        </div>

        {/* Market Trends */}
        <div className="flex items-center gap-2 mb-6 px-1">
          <BarChart3 className="w-6 h-6 text-charcoal-800" />
          <h2 className="text-xl font-bold text-charcoal-900">{t('insights.categoryTrends')}</h2>
        </div>

        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div>
              <h3 className="font-semibold text-charcoal-900 mb-4 flex items-center justify-between">
                {t('insights.trendingUp')} <TrendingUp className="w-4 h-4 text-green-600" />
              </h3>
              <ul className="space-y-3">
                {[
                  { name: 'Organza Sarees', trend: '+42%', isHot: true },
                  { name: 'Mirror Work Lehengas', trend: '+28%', isHot: false },
                  { name: 'Kundan Jewelry', trend: '+15%', isHot: false },
                ].map((item, i) => (
                  <li key={i} className="flex items-center justify-between p-3 bg-green-50/50 rounded-lg hover:bg-green-50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-charcoal-800">{item.name}</span>
                      {item.isHot && <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">{t('insights.hot')}</span>}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-green-600 font-bold text-sm">{item.trend}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-charcoal-800 opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-charcoal-900 mb-4 flex items-center justify-between">
                {t('insights.trendingDown')} <TrendingUp className="w-4 h-4 text-rose-600 rotate-180" />
              </h3>
              <ul className="space-y-3">
                {[
                  { name: 'Heavy Bridal Velvet', trend: '-21%' },
                  { name: 'Woolen Shawls', trend: '-45%' },
                  { name: 'Synthetic Kurtis', trend: '-12%' },
                ].map((item, i) => (
                  <li key={i} className="flex items-center justify-between p-3 bg-rose-50/50 rounded-lg hover:bg-rose-50 transition-colors group cursor-pointer">
                    <span className="font-medium text-charcoal-800">{item.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-rose-600 font-bold text-sm">{item.trend}</span>
                      <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-charcoal-800 opacity-0 group-hover:opacity-100 transition-all" />
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
          <div className="bg-gray-50 p-4 text-center">
            <p className="text-sm text-gray-500">{t('insights.trendsUpdated')}</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InsightsPage;
