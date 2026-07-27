import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { bookService } from '../services/bookService';
import BookCard from '../components/Books/BookCard';
import BookSearch from '../components/Books/BookSearch';
import Loader from '../components/Common/Loader';

const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalBooks: 0,
  });
  const [filters, setFilters] = useState({});
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const params = {};
    if (queryParams.get('category')) params.category = queryParams.get('category');
    if (queryParams.get('search')) params.search = queryParams.get('search');
    setFilters(params);
    fetchBooks(1, params);
  }, [location.search]);

  const fetchBooks = async (page = 1, searchFilters = filters) => {
    setLoading(true);
    try {
      const data = await bookService.getBooks({ page, limit: 12, ...searchFilters });
      setBooks(data.books);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
        totalBooks: data.totalBooks,
      });
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (newFilters) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    if (newFilters.category) params.append('category', newFilters.category);
    if (newFilters.search) params.append('search', newFilters.search);
    navigate({ search: params.toString() });
    fetchBooks(1, newFilters);
  };

  const handlePageChange = (newPage) => {
    fetchBooks(newPage, filters);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <Loader />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">All Books</h1>
      
      <BookSearch onSearch={handleSearch} initialFilters={filters} />
      
      <div className="mb-4 text-gray-600">
        Found {pagination.totalBooks} books
      </div>
      
      {books.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-xl text-gray-600">No books found</p>
          <button onClick={() => handleSearch({})} className="btn-primary mt-4">
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          
          {/* Pagination */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center mt-8 space-x-2">
              <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {pagination.currentPage} of {pagination.totalPages}
              </span>
              <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
                className="px-4 py-2 border rounded-lg disabled:opacity-50 hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BooksPage;