import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookService } from '../../services/bookService';
import { orderService } from '../../services/orderService';
import Loader from '../../components/Common/Loader';
import { FiBook, FiShoppingBag, FiDollarSign, FiTrendingUp, FiPlus, FiArrowRight } from 'react-icons/fi';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalOrders: 0,
    totalRevenue: 0,
    pendingOrders: 0,
  });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [booksData, ordersData] = await Promise.all([
        bookService.getBooks({ limit: 1 }),
        orderService.getAllOrders(),
      ]);

      const revenue = ordersData.reduce((sum, order) => sum + parseFloat(order.total_price), 0);
      const pending = ordersData.filter((o) => o.status === 'pending').length;

      setStats({
        totalBooks: booksData.totalBooks,
        totalOrders: ordersData.length,
        totalRevenue: revenue,
        pendingOrders: pending,
      });

      setRecentOrders(ordersData.slice(0, 6));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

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

  if (loading) return <Loader />;

  const statCards = [
    { title: 'Total Books', value: stats.totalBooks, icon: FiBook, bg: 'bg-indigo-50', color: 'text-indigo-600' },
    { title: 'Total Orders', value: stats.totalOrders, icon: FiShoppingBag, bg: 'bg-emerald-50', color: 'text-emerald-600' },
    { title: 'Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: FiDollarSign, bg: 'bg-amber-50', color: 'text-amber-600' },
    { title: 'Pending Orders', value: stats.pendingOrders, icon: FiTrendingUp, bg: 'bg-violet-50', color: 'text-violet-600' },
  ];

  return (
    <div className="space-y-8">
      <div className="rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 p-6 text-white shadow-lg sm:p-8">
        <p className="text-slate-400 text-sm font-medium">Store Management</p>
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">Admin Overview</h2>
        <p className="mt-2 text-slate-400 max-w-lg">
          Monitor sales, manage inventory, and process orders from your control panel.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.title} className="stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.title}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-slate-200/80 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
            <h3 className="font-semibold text-slate-900">Recent Orders</h3>
            <Link to="/admin/orders" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50/80">
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Order</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentOrders.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-12 text-center text-slate-500">
                      No orders yet
                    </td>
                  </tr>
                ) : (
                  recentOrders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-50/50 transition">
                      <td className="px-6 py-4 font-mono text-sm font-medium text-slate-900">
                        {order.order_number}
                      </td>
                      <td className="px-6 py-4 font-semibold text-slate-900">
                        ${parseFloat(order.total_price).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span className={getStatusBadge(order.status)}>{order.status}</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(order.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/80 bg-white shadow-sm p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              to="/admin/books"
              className="flex items-center justify-between rounded-xl bg-indigo-600 p-4 text-white transition hover:bg-indigo-700"
            >
              <div className="flex items-center gap-3">
                <FiPlus className="h-5 w-5" />
                <span className="font-medium">Manage Books</span>
              </div>
              <FiArrowRight className="h-4 w-4 opacity-70" />
            </Link>
            <Link
              to="/admin/orders"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                  <FiShoppingBag className="h-4 w-4" />
                </div>
                <span className="font-medium text-slate-900">Manage Orders</span>
              </div>
              <FiArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
            <Link
              to="/"
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-indigo-300 hover:bg-indigo-50/50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <FiBook className="h-4 w-4" />
                </div>
                <span className="font-medium text-slate-900">View Storefront</span>
              </div>
              <FiArrowRight className="h-4 w-4 text-slate-400" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
