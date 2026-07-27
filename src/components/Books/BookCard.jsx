import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { FiStar } from 'react-icons/fi';

const BookCard = ({ book }) => {
  const { addToCart } = useCart();
  const location = useLocation();
  const basePath = location.pathname.startsWith('/dashboard') ? '/dashboard' : '';

  return (
    <div className="card">
      <div className="relative h-64">
        <img
          src={book.cover_image && book.cover_image !== 'https://via.placeholder.com/300x400?text=Book+Cover' ? book.cover_image : `https://placehold.co/300x400/EEE/999?text=${encodeURIComponent(book.title)}`}
          alt={book.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <Link to={`${basePath}/books/${book.id}`}>
          <h3 className="text-lg font-semibold mb-2 hover:text-blue-600 transition line-clamp-2">
            {book.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
        <div className="flex items-center mb-2">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                className={`w-4 h-4 ${i < Math.floor(book.ratings) ? 'fill-current' : ''}`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({book.num_reviews})</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-blue-600">${parseFloat(book.price).toFixed(2)}</span>
          <button
            onClick={() => addToCart(book, 1)}
            disabled={book.stock === 0}
            className={`px-4 py-2 rounded-lg transition ${
              book.stock > 0
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {book.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;