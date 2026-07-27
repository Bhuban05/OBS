import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  FiBook,
  FiBookOpen,
  FiGrid,
  FiLogOut,
  FiMenu,
  FiPackage,
  FiShoppingBag,
  FiUser,
  FiX,
  FiHome,
} from 'react-icons/fi';

const DashboardLayout = ({ isAdmin = false }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userLinks = [
    { to: '/dashboard', icon: FiGrid, label: 'Overview' },
    { to: '/my-orders', icon: FiPackage, label: 'My Orders' },
    { to: '/dashboard/books', icon: FiBook, label: 'Browse Books' },
    { to: '/profile', icon: FiUser, label: 'Profile' },
  ];

  const adminLinks = [
    { to: '/admin', icon: FiGrid, label: 'Dashboard' },
    { to: '/admin/books', icon: FiBook, label: 'Manage Books' },
    { to: '/admin/orders', icon: FiShoppingBag, label: 'Manage Orders' },
    { to: '/', icon: FiHome, label: 'View Store' },
  ];

  const links = isAdmin ? adminLinks : userLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => {
    if (path === '/admin' || path === '/dashboard') {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <div className="flex flex-1 flex-col">
      <div className="flex h-16 items-center gap-3 border-b border-slate-700/50 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500">
          <FiBookOpen className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-bold text-white text-sm">BookStore</p>
          <p className="text-xs text-slate-400">{isAdmin ? 'Admin Panel' : 'My Account'}</p>
        </div>
      </div>

      <div className="px-4 py-6">
        <div className="mb-6 flex items-center gap-3 rounded-xl bg-slate-800 px-4 py-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-sm font-bold text-white">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
            <p className="truncate text-xs text-slate-400">{user?.email}</p>
          </div>
        </div>

        <nav className="space-y-1">
          {links.map(({ to, icon: Icon, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive(to)
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-slate-700/50 p-4">
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
        >
          <FiLogOut className="h-5 w-5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="hidden w-64 shrink-0 flex-col bg-slate-900 lg:flex min-h-screen">
        <div className="flex flex-col min-h-screen">
          <SidebarContent />
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="relative flex h-full w-64 flex-col bg-slate-900 min-h-screen">
            <div className="flex flex-col min-h-screen">
            <button
              onClick={() => setSidebarOpen(false)}
              className="absolute right-4 top-4 text-slate-400 hover:text-white"
            >
              <FiX className="h-6 w-6" />
            </button>
            <SidebarContent />
            </div>
          </aside>
        </div>
      )}

      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-slate-200 bg-white px-4 shadow-sm lg:px-8">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          >
            <FiMenu className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-semibold text-slate-900">
              {isAdmin ? 'Admin Dashboard' : 'My Dashboard'}
            </h1>
          </div>
          <Link to="/dashboard/books" className="btn-ghost hidden sm:inline-flex">
            <FiBook className="h-4 w-4" />
            Shop Books
          </Link>
        </header>

        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
