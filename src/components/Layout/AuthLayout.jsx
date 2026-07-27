import React from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen } from 'react-icons/fi';

const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-300 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col justify-between p-12 text-white w-full">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur">
              <FiBookOpen className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold tracking-tight">BookStore</span>
          </Link>

          <div className="max-w-md">
            <h1 className="text-4xl font-bold leading-tight mb-4">
              Your next great read is waiting
            </h1>
            <p className="text-indigo-100 text-lg leading-relaxed">
              Discover thousands of books, track your orders, and manage your library — all in one place.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-4">
              {[
                { value: '10K+', label: 'Books' },
                { value: '5K+', label: 'Readers' },
                { value: '99%', label: 'Happy' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white/10 backdrop-blur p-4 text-center">
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-indigo-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-sm text-indigo-200">
            © 2026 BookStore. All rights reserved.
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16 bg-slate-50">
        <div className="lg:hidden mb-8">
          <Link to="/" className="flex items-center gap-2 text-indigo-600">
            <FiBookOpen className="h-7 w-7" />
            <span className="text-xl font-bold">BookStore</span>
          </Link>
        </div>

        <div className="mx-auto w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
            {subtitle && <p className="mt-2 text-slate-500">{subtitle}</p>}
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
