import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bookService } from '../services/bookService';
import BookCard from '../components/Books/BookCard';
import Loader from '../components/Common/Loader';
import { FiArrowRight, FiBookOpen } from 'react-icons/fi';

const HomePage = () => {
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const data = await bookService.getBooks({ page: 1, limit: 8 });
        setFeaturedBooks(data.books);
      } catch (error) {
        console.error('Error fetching books:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 text-white">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-violet-300 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-indigo-100 mb-6 backdrop-blur">
            <FiBookOpen className="h-4 w-4" />
            Thousands of books available
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-6">
            Discover Your Next
            <span className="block text-indigo-200">Great Read</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-indigo-100 mb-10">
            Explore our vast collection of fiction, non-fiction, technology, and more. Fast delivery and secure checkout.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/books"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 text-base font-semibold text-indigo-600 shadow-lg transition hover:bg-indigo-50"
            >
              Browse Books
              <FiArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Books</h2>
            <p className="text-slate-500 mt-1">Handpicked titles just for you</p>
          </div>
          <Link to="/books" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 hidden sm:inline-flex items-center gap-1">
            View all <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-12">Why Choose BookStore?</h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { emoji: '📚', title: 'Vast Collection', desc: 'Thousands of books across all genres' },
              { emoji: '🚚', title: 'Fast Delivery', desc: 'Free shipping on orders over $50' },
              { emoji: '🔒', title: 'Secure Payment', desc: 'Multiple safe payment options' },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white p-8 text-center shadow-sm border border-slate-200/80">
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-10">Browse by Category</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {['Fiction', 'Non-Fiction', 'Technology', 'History'].map((category) => (
            <Link
              key={category}
              to={`/books?category=${category}`}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-center transition hover:border-indigo-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <h3 className="text-lg font-semibold text-slate-800 group-hover:text-indigo-600 transition">{category}</h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
