import { 
  TrendingUp, 
  Package, 
  ShoppingBag, 
  Wallet, 
  ChevronRight, 
  Plus, 
  MoreHorizontal,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const RECENT_ORDERS = [
  { id: 'ORD-8921', product: 'Banarasi Silk Lehenga', customer: 'Riya Singh', date: 'Today, 2:30 PM', status: 'Processing', amount: '₹12,499' },
  { id: 'ORD-8920', product: 'Zardozi Work Potli Bag', customer: 'Pooja Sharma', date: 'Today, 11:15 AM', status: 'Shipped', amount: '₹1,800' },
  { id: 'ORD-8919', product: 'Handwoven Cotton Kurta', customer: 'Anita Desai', date: 'Yesterday', status: 'Delivered', amount: '₹3,999' },
  { id: 'ORD-8918', product: 'Kundan Choker', customer: 'Neha Gupta', date: 'Yesterday', status: 'Delivered', amount: '₹8,500' },
];

const SellerDashboard = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-plum-900">Aanya Boutique</h1>
            <p className="text-gray-500 mt-1">{t('dashboard.welcomeBack')}</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary py-2 px-4 shadow-sm bg-white">
              {t('dashboard.viewStorefront')}
            </button>
            <button className="btn-primary py-2 px-4 shadow-sm flex items-center gap-2">
              <Plus className="w-4 h-4" /> {t('dashboard.addProduct')}
            </button>
          </div>
        </div>

        {/* Onboarding Notice */}
        <div className="bg-plum-50 border border-plum-200 rounded-xl p-4 mb-8 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-plum-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-plum-900">{t('dashboard.completeProfile')}</h3>
            <p className="text-sm text-plum-800 mt-1">{t('dashboard.completeProfileText')}</p>
          </div>
          <button className="text-sm font-medium text-plum-700 bg-white border border-plum-200 px-4 py-2 rounded-lg hover:bg-plum-100 transition-colors">
            {t('dashboard.completeSetup')}
          </button>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-900">{t('dashboard.codOpsTitle')}</h3>
            <p className="text-sm text-amber-800 mt-1">{t('dashboard.codOpsText')}</p>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-gray-100 rounded-lg">
                <Wallet className="w-6 h-6 text-charcoal-700" />
              </div>
              <span className="flex items-center text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" /> 12%
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">{t('dashboard.totalRevenue')}</p>
            <h3 className="text-2xl font-bold text-charcoal-900 mt-1">₹84,500</h3>
          </div>
          
          <div className="card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-rose-100 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-rose-600" />
              </div>
              <span className="flex items-center text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                <TrendingUp className="w-3 h-3 mr-1" /> 5%
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">{t('dashboard.totalOrders')}</p>
            <h3 className="text-2xl font-bold text-charcoal-900 mt-1">42</h3>
          </div>

          <div className="card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 font-medium">{t('dashboard.activeProducts')}</p>
            <h3 className="text-2xl font-bold text-charcoal-900 mt-1">128</h3>
          </div>

          <div className="card p-6 relative overflow-hidden group">
            <div className="absolute inset-0 bg-plum-900 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 rounded-xl"></div>
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-plum-100 group-hover:bg-plum-800 rounded-lg transition-colors">
                  <Wallet className="w-6 h-6 text-plum-600 group-hover:text-gold-400 transition-colors" />
                </div>
              </div>
              <p className="text-sm text-gray-500 font-medium group-hover:text-plum-200 transition-colors">{t('dashboard.nextPayout')}</p>
              <h3 className="text-2xl font-bold text-charcoal-900 mt-1 group-hover:text-white transition-colors">₹12,450</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders List */}
          <div className="lg:col-span-2 card">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-charcoal-900">{t('dashboard.recentOrders')}</h2>
              <button className="text-sm text-plum-700 font-medium hover:underline flex items-center">
                {t('dashboard.viewAll')} <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50/50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-6 py-4 font-medium">{t('dashboard.order')}</th>
                    <th className="px-6 py-4 font-medium">{t('dashboard.product')}</th>
                    <th className="px-6 py-4 font-medium">{t('dashboard.status')}</th>
                    <th className="px-6 py-4 font-medium">{t('dashboard.amount')}</th>
                    <th className="px-6 py-4 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {RECENT_ORDERS.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-semibold text-charcoal-900">{order.id}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{order.date}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-charcoal-900 font-medium">{order.product}</p>
                        <p className="text-gray-500 text-xs mt-0.5">{order.customer}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                          order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                          order.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          {order.status === 'Delivered' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                          {order.status === 'Processing' && <Clock className="w-3 h-3 mr-1" />}
                          {order.status === 'Delivered' ? t('dashboard.delivered') : order.status === 'Shipped' ? t('dashboard.shipped') : t('dashboard.processing')}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-medium text-charcoal-900">
                        {order.amount}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-gray-400 hover:text-charcoal-900">
                          <MoreHorizontal className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions & Low Stock */}
          <div className="space-y-6">
            <div className="card p-6 bg-plum-900 text-white">
              <h2 className="text-lg font-bold mb-2">{t('dashboard.insightsTitle')}</h2>
              <p className="text-plum-200 text-sm mb-6 leading-relaxed">
                {t('dashboard.insightsText')}
              </p>
              <button className="w-full bg-white text-plum-900 font-semibold py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                {t('dashboard.detailedInsight')}
              </button>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-bold text-charcoal-900 mb-4 flex items-center justify-between">
                {t('dashboard.lowStock')}
                <span className="bg-rose-100 text-rose-700 text-xs px-2 py-1 rounded-full font-bold">3</span>
              </h2>
              <div className="space-y-4">
                {[
                  { name: 'Bridal Chura Set', stock: 2 },
                  { name: 'Georgette Sharara', stock: 1 },
                  { name: 'Kundan Maang Tikka', stock: 0 }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center text-sm">
                    <span className="text-charcoal-800 font-medium">{item.name}</span>
                    <span className={`font-bold ${item.stock === 0 ? 'text-rose-600' : 'text-amber-600'}`}>
                      {item.stock} {t('dashboard.left')}
                    </span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 text-sm text-plum-700 font-medium hover:text-plum-800 transition-colors border border-plum-200 py-2 rounded-lg hover:bg-plum-50">
                {t('dashboard.manageInventory')}
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
