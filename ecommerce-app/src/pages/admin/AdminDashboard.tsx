import * as React from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  Tag, 
  ShoppingCart, 
  Plus,
  TrendingUp,
  Activity
} from 'lucide-react';
import { getProducts, getCategories, getOffers } from '../../services/mockData';

export function AdminDashboard() {
  const [stats, setStats] = React.useState({
    totalProducts: 0,
    totalCategories: 0,
    totalOffers: 0,
    totalOrders: 234,
  });

  React.useEffect(() => {
    const products = getProducts();
    const categories = getCategories();
    const offers = getOffers();
    
    setStats({
      totalProducts: products.length,
      totalCategories: categories.length,
      totalOffers: offers.length,
      totalOrders: 234,
    });
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Welcome back, Admin! 👋</h1>
            <p className="text-indigo-100">Manage your e-commerce store from here.</p>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <Activity className="h-12 w-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalProducts}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg">
              <Package className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Categories</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalCategories}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg">
              <Tag className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Offers</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalOffers}</p>
            </div>
            <div className="bg-orange-100 p-3 rounded-lg">
              <TrendingUp className="h-6 w-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900">{stats.totalOrders}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg">
              <ShoppingCart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            to="/admin/products"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-400 hover:bg-indigo-50 transition-colors group"
          >
            <div className="text-center">
              <Plus className="h-8 w-8 text-gray-400 group-hover:text-indigo-600 mx-auto mb-2 transition-colors" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-indigo-600">Manage Products</p>
            </div>
          </Link>
          
          <Link
            to="/admin/categories"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-400 hover:bg-green-50 transition-colors group"
          >
            <div className="text-center">
              <Tag className="h-8 w-8 text-gray-400 group-hover:text-green-600 mx-auto mb-2 transition-colors" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-green-600">Manage Categories</p>
            </div>
          </Link>
          
          <Link
            to="/admin/offers"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-400 hover:bg-purple-50 transition-colors group"
          >
            <div className="text-center">
              <TrendingUp className="h-8 w-8 text-gray-400 group-hover:text-purple-600 mx-auto mb-2 transition-colors" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-purple-600">Manage Offers</p>
            </div>
          </Link>

          <Link
            to="/admin/orders"
            className="flex items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors group"
          >
            <div className="text-center">
              <ShoppingCart className="h-8 w-8 text-gray-400 group-hover:text-blue-600 mx-auto mb-2 transition-colors" />
              <p className="text-sm font-medium text-gray-600 group-hover:text-blue-600">View Orders</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
