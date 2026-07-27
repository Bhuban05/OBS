const { Book, Review, User } = require('../models/associations');
const { Op } = require('sequelize');

const getBooks = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    
    let where = {};
    
    if (req.query.search) {
      where[Op.or] = [
        { title: { [Op.like]: `%${req.query.search}%` } },
        { author: { [Op.like]: `%${req.query.search}%` } },
        { description: { [Op.like]: `%${req.query.search}%` } }
      ];
    }
    
    if (req.query.category && req.query.category !== 'All') {
      where.category = req.query.category;
    }
    
    if (req.query.minPrice || req.query.maxPrice) {
      where.price = {};
      if (req.query.minPrice) where.price[Op.gte] = parseFloat(req.query.minPrice);
      if (req.query.maxPrice) where.price[Op.lte] = parseFloat(req.query.maxPrice);
    }
    
    const { count, rows: books } = await Book.findAndCountAll({
      where,
      limit,
      offset,
      order: [['created_at', 'DESC']]
    });
    
    res.json({
      books,
      currentPage: page,
      totalPages: Math.ceil(count / limit),
      totalBooks: count
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookById = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id, {
      include: [{
        model: Review,
        attributes: ['id', 'user_name', 'rating', 'comment', 'created_at']
      }]
    });
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    await book.update(req.body);
    res.json(book);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByPk(req.params.id);
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    await book.destroy();
    res.json({ message: 'Book removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createBookReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const book = await Book.findByPk(req.params.id);
    
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }
    
    const existingReview = await Review.findOne({
      where: {
        book_id: req.params.id,
        user_id: req.user.id
      }
    });
    
    if (existingReview) {
      return res.status(400).json({ message: 'Book already reviewed' });
    }
    
    const review = await Review.create({
      book_id: req.params.id,
      user_id: req.user.id,
      user_name: req.user.name,
      rating: Number(rating),
      comment
    });
    
    // Update book ratings
    const reviews = await Review.findAll({
      where: { book_id: req.params.id }
    });
    
    const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
    const avgRating = totalRating / reviews.length;
    
    await book.update({
      ratings: avgRating,
      num_reviews: reviews.length
    });
    
    res.status(201).json({ message: 'Review added', review });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  createBookReview
};