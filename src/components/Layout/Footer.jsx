import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">BookStore</h3>
            <p className="text-gray-300">Your one-stop shop for all books</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/books" className="text-gray-300 hover:text-white">Browse Books</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/books?category=Fiction" className="text-gray-300 hover:text-white">Fiction</Link></li>
              <li><Link to="/books?category=Non-Fiction" className="text-gray-300 hover:text-white">Non-Fiction</Link></li>
              <li><Link to="/books?category=Technology" className="text-gray-300 hover:text-white">Technology</Link></li>
              <li><Link to="/books?category=Science" className="text-gray-300 hover:text-white">Science</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Email: info@bookstore.com</li>
              <li>Phone: (555) 123-4567</li>
              <li>Address: 123 Book St, Reading City</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-300">
          <p>&copy; 2024 BookStore. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;