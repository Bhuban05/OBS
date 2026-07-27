import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/orderService';
import { bookService } from '../services/bookService';
import Loader from '../components/Common/Loader';
import BookCard from '../components/Books/BookCard';
import {
  FiBook,
  FiPackage,
  FiShoppingCart,
  FiArrowRight,
  FiClock,
} from 'react-icons/fi';

const DashboardPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [ordersData, booksData] = await Promise.all([
          orderService.getMyOrders(),
          bookService.getBooks({ limit: 4 }),
        ]);
        setOrders(ordersData);
        setFeaturedBooks(booksData.books);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStatusBadge = (status) => {
    const map = {
      pending: 'badge badge-pending',
      processing: 'badge badge-processing',
      shipped: 'badge badge-shipped',
      delivered: 'badge badge-delivered',
      cancelled: 'badge badge-cancelled',
    };
    return map[status] || 'badge bg-slate-100 text-slate-700';
  };

  const totalSpent = orders.reduce((sum, o) => sum + parseFloat(o.total_price || 0), 0);
  const recentOrders = orders.slice(0, 5);

  if (loading) return <Loader />;

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-lg sm:p-8">
        <p className="text-indigo-200 text-sm font-medium">Welcome back,</p>
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{user?.name} 👋</h2>
        <p className="mt-2 text-indigo-100 max-w-lg">
          Track your orders, discover new books, and manage your account from your personal dashboard.
        </p>
        <Link
          to="/books"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50"
        >
          Browse Books
          <FiArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: 'Total Orders', value: orders.length, icon: FiPackage, color: 'text-indigo-600 bg-indigo-50' },
          { label: 'Total Spent', value: `$${totalSpent.toFixed(2)}`, icon: FiShoppingCart, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Books Available', value: '1000+', icon: FiBook, color: 'text-violet-600 bg-violet-50' },
        ].map((stat) => (
          <div key={stat.label} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h3 className="font-semibold text-slate-900">Recent Orders</h3>
            <Link to="/my-orders" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View all
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <div className="flex flex-col items-center py-12 text-center px-6">
              <FiClock className="h-10 w-10 text-slate-300 mb-3" />
              <p className="text-slate-500">No orders yet</p>
              <Link to="/books" className="btn-primary mt-4 text-sm">
                Start Shopping
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between px-6 py-4">
                  <div>
                    <p className="font-mono text-sm font-medium text-slate-900">{order.order_number}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">${parseFloat(order.total_price).toFixed(2)}</p>
                    <span className={`mt-1 ${getStatusBadge(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link to="/books" className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                  <FiBook className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Browse Books</p>
                  <p className="text-xs text-slate-500">Explore our collection</p>
                </div>
              </div>
              <FiArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
            <Link to="/cart" className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  <FiShoppingCart className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">View Cart</p>
                  <p className="text-xs text-slate-500">Complete your purchase</p>
                </div>
              </div>
              <FiArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
            <Link to="/profile" className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <FiPackage className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">Edit Profile</p>
                  <p className="text-xs text-slate-500">Update your details</p>
                </div>
              </div>
              <FiArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>

      {featuredBooks.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-slate-900">Recommended for You</h3>
            <Link to="/books" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              See all books
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
