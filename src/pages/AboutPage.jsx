import React from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiHeart, FiShoppingBag } from 'react-icons/fi';

const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 mx-auto mb-6">
          <FiBookOpen className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold mb-4">About BookStore</h1>
        <p className="text-lg text-gray-600 mb-12">
          Your destination for discovering and purchasing great books online.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 mx-auto mb-4">
            <FiBookOpen className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Wide Selection</h3>
          <p className="text-gray-600 text-sm">
            Browse thousands of books across every genre imaginable.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 mx-auto mb-4">
            <FiShoppingBag className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Easy Checkout</h3>
          <p className="text-gray-600 text-sm">
            Secure payments with Khalti and fast delivery.
          </p>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 mx-auto mb-4">
            <FiHeart className="h-6 w-6 text-indigo-600" />
          </div>
          <h3 className="text-lg font-semibold mb-2">Customer First</h3>
          <p className="text-gray-600 text-sm">
            Dedicated support and hassle-free returns.
          </p>
        </div>
      </div>

      <div className="text-center">
        <Link to="/books" className="btn-primary inline-block">
          Browse Books
        </Link>
      </div>
    </div>
  );
};

export default AboutPage;
