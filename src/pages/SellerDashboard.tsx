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

const RECENT_ORDERS = [
  { id: 'ORD-8921', product: 'Banarasi Silk Lehenga', customer: 'Riya Singh', date: 'Today, 2:30 PM', status: 'Processing', amount: '₹12,499' },
  { id: 'ORD-8920', product: 'Zardozi Work Potli Bag', customer: 'Pooja Sharma', date: 'Today, 11:15 AM', status: 'Shipped', amount: '₹1,800' },
  { id: 'ORD-8919', product: 'Handwoven Cotton Kurta', customer: 'Anita Desai', date: 'Yesterday', status: 'Delivered', amount: '₹3,999' },
  { id: 'ORD-8918', product: 'Kundan Choker', customer: 'Neha Gupta', date: 'Yesterday', status: 'Delivered', amount: '₹8,500' },
];

const SellerDashboard = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-plum-900">Aanya Boutique</h1>
            <p className="text-gray-500 mt-1">Welcome back, Anjali. Here's what's happening today.</p>
          </div>
          <div className="flex gap-3">
            <button className="btn-secondary py-2 px-4 shadow-sm bg-white">
              View Storefront
            </button>
            <button className="btn-primary py-2 px-4 shadow-sm flex items-center gap-2">
              <Plus className="w-4 h-4" /> Add Product
            </button>
          </div>
        </div>

        {/* Onboarding Notice */}
        <div className="bg-plum-50 border border-plum-200 rounded-xl p-4 mb-8 flex items-start gap-4">
          <AlertCircle className="w-6 h-6 text-plum-600 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h3 className="font-semibold text-plum-900">Complete your boutique profile</h3>
            <p className="text-sm text-plum-800 mt-1">You need to upload your GSTIN and bank details before you can receive payouts.</p>
          </div>
          <button className="text-sm font-medium text-plum-700 bg-white border border-plum-200 px-4 py-2 rounded-lg hover:bg-plum-100 transition-colors">
            Complete Setup
          </button>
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
            <p className="text-sm text-gray-500 font-medium">Total Revenue (30d)</p>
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
            <p className="text-sm text-gray-500 font-medium">Total Orders (30d)</p>
            <h3 className="text-2xl font-bold text-charcoal-900 mt-1">42</h3>
          </div>

          <div className="card p-6">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <p className="text-sm text-gray-500 font-medium">Active Products</p>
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
              <p className="text-sm text-gray-500 font-medium group-hover:text-plum-200 transition-colors">Next Payout (Tomorrow)</p>
              <h3 className="text-2xl font-bold text-charcoal-900 mt-1 group-hover:text-white transition-colors">₹12,450</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders List */}
          <div className="lg:col-span-2 card">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-charcoal-900">Recent Orders</h2>
              <button className="text-sm text-plum-700 font-medium hover:underline flex items-center">
                View all <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50/50 text-gray-500 font-medium">
                  <tr>
                    <th className="px-6 py-4 font-medium">Order</th>
                    <th className="px-6 py-4 font-medium">Product</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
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
                          {order.status}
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
              <h2 className="text-lg font-bold mb-2">BoutiqueKart Insights</h2>
              <p className="text-plum-200 text-sm mb-6 leading-relaxed">
                Lehengas in <span className="text-white font-semibold">Wine</span> and <span className="text-white font-semibold">Deep Plum</span> colors are trending up 24% this week in Delhi NCR. Consider boosting your ads for these.
              </p>
              <button className="w-full bg-white text-plum-900 font-semibold py-2.5 rounded-lg hover:bg-gray-100 transition-colors text-sm">
                View detailed insight
              </button>
            </div>

            <div className="card p-6">
              <h2 className="text-lg font-bold text-charcoal-900 mb-4 flex items-center justify-between">
                Low Stock Alerts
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
                      {item.stock} left
                    </span>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 text-sm text-plum-700 font-medium hover:text-plum-800 transition-colors border border-plum-200 py-2 rounded-lg hover:bg-plum-50">
                Manage Inventory
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
