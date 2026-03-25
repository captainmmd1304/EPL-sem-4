import { Lightbulb, TrendingUp, AlertTriangle, Info, ArrowUpRight, BarChart3, ChevronRight } from 'lucide-react';

const InsightsPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-plum-900">Smart Insights</h1>
          <p className="text-charcoal-800 mt-2 max-w-2xl">
            Data-backed recommendations to grow your boutique. We analyze millions of data points across BoutiqueKart to help you stock the right products at the right time.
          </p>
        </div>

        {/* High Priority Actions */}
        <h2 className="text-lg font-bold text-charcoal-900 mb-4 px-1">Top Opportunities for You</h2>
        <div className="grid lg:grid-cols-2 gap-6 mb-12">
          
          <div className="card border-l-4 border-l-gold-500 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-gold-50 rounded-lg">
                    <Lightbulb className="w-5 h-5 text-gold-600" />
                  </div>
                  <h3 className="font-bold text-charcoal-900">Stock Demand Alert</h3>
                </div>
                <span className="text-xs font-bold text-gold-700 bg-gold-100 px-2 py-1 rounded-full">High Impact</span>
              </div>
              <h4 className="text-xl font-heading text-plum-900 mb-2">Increase stock of "Pastel Lehengas"</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                We've noticed a significant spike in searches for pastel-colored ethnic wear, specifically in Tier 1 cities. Your store receives high traffic but lacks inventory in this category.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-1">Why this recommendation?</p>
                  <p className="text-sm text-gray-600">Searches for "Pastel Lehenga" are up <span className="text-green-600 font-bold flex items-center inline-flex"><TrendingUp className="w-3 h-3 mr-1" /> 45%</span> across BoutiqueKart this month. Historically, boutiques updating inventory now see a 2x conversion rate increase by wedding season.</p>
                </div>
              </div>

              <button className="text-plum-700 font-bold text-sm flex items-center hover:text-plum-900 transition-colors">
                View related trends <ArrowUpRight className="w-4 h-4 ml-1" />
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
                  <h3 className="font-bold text-charcoal-900">Pricing Optimization</h3>
                </div>
              </div>
              <h4 className="text-xl font-heading text-plum-900 mb-2">Adjust pricing for "Handwoven Silk Sarees"</h4>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Your current list price is ₹15,999, which is 20% higher than the market average for similar quality and craftsmanship.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-4 mb-4 border border-gray-100 flex items-start gap-3">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-1">Why this recommendation?</p>
                  <p className="text-sm text-gray-600">Similar products in the ₹11k-₹13k range have <span className="font-bold text-charcoal-900">3.5x higher view-to-purchase conversion</span>. A 10% discount could boost overall revenue.</p>
                </div>
              </div>

              <button className="text-plum-700 font-bold text-sm flex items-center hover:text-plum-900 transition-colors">
                Edit Product Prices <ArrowUpRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>

        </div>

        {/* Market Trends */}
        <div className="flex items-center gap-2 mb-6 px-1">
          <BarChart3 className="w-6 h-6 text-charcoal-800" />
          <h2 className="text-xl font-bold text-charcoal-900">Category Trends (Last 30 Days)</h2>
        </div>

        <div className="card overflow-hidden">
          <div className="p-6 border-b border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div>
              <h3 className="font-semibold text-charcoal-900 mb-4 flex items-center justify-between">
                Trending Up <TrendingUp className="w-4 h-4 text-green-600" />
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
                      {item.isHot && <span className="bg-rose-100 text-rose-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Hot</span>}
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
                Trending Down <TrendingUp className="w-4 h-4 text-rose-600 rotate-180" />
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
            <p className="text-sm text-gray-500">Trends are updated weekly based on millions of anonymized searches across BoutiqueKart.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default InsightsPage;
