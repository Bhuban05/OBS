import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { FiShoppingCart, FiUser, FiMenu, FiX, FiBookOpen, FiGrid } from 'react-icons/fi';

const Navbar = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600">
              <FiBookOpen className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">BookStore</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {isAuthenticated && (
              <Link to="/dashboard" className="btn-ghost">
                <FiGrid className="h-4 w-4" />
                Dashboard
              </Link>
            )}
            <Link to="/" className="btn-ghost">Home</Link>
            <Link to="/books" className="btn-ghost">Books</Link>
            <Link to="/about" className="btn-ghost">About</Link>
            {isAdmin && (
              <Link to="/admin" className="btn-ghost">Admin</Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/cart" className="relative rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100">
              <FiShoppingCart className="h-5 w-5" />
              {getTotalItems() > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                  {getTotalItems()}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="relative group">
                <button className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                    {user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="max-w-[100px] truncate">{user?.name}</span>
                </button>
                <div className="absolute right-0 mt-2 w-52 origin-top-right scale-95 rounded-xl border border-slate-200 bg-white py-1 opacity-0 shadow-lg transition group-hover:scale-100 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
                  <Link to="/dashboard" className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                    <FiGrid className="h-4 w-4" /> Dashboard
                  </Link>
                  <Link to="/profile" className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                    <FiUser className="h-4 w-4" /> Profile
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                      Admin Panel
                    </Link>
                  )}
                  <hr className="my-1 border-slate-100" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center px-4 py-2.5 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <>
                <Link to="/login" className="btn-ghost">Sign in</Link>
                <Link to="/register" className="btn-primary">Get Started</Link>
              </>
            )}
          </div>

          <button
            className="rounded-xl p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="border-t border-slate-100 py-4 md:hidden">
            <div className="flex flex-col gap-1">
              {isAuthenticated && (
                <Link to="/dashboard" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
              )}
              <Link to="/" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>Home</Link>
              <Link to="/books" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>Books</Link>
              <Link to="/about" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>About</Link>
              <Link to="/cart" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>
                Cart ({getTotalItems()})
              </Link>
              {isAuthenticated ? (
                <>
                  <Link to="/my-orders" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>My Orders</Link>
                  <Link to="/profile" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>Profile</Link>
                  {isAdmin && (
                    <Link to="/admin" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>Admin</Link>
                  )}
                  <button onClick={handleLogout} className="btn-ghost justify-start text-red-600">Sign out</button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost justify-start" onClick={() => setIsMenuOpen(false)}>Sign in</Link>
                  <Link to="/register" className="btn-primary mx-0" onClick={() => setIsMenuOpen(false)}>Get Started</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
