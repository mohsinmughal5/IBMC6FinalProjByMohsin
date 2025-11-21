// routes/books.js
const express = require('express');
const Review = require('../models/review');
// Assume BookData is your preloaded JSON or data module
const BookData = require('../models/book'); 

const router = express.Router();

// --- PUBLIC: Retrieve all books (GET /books) ---
router.get('/', async (req, res) => {
    try {
        // Assuming BookData has a method to get all books
        const allBooks = await BookData.getAllBooks(); 
        res.json(allBooks);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve books.' });
    }
});

// --- PUBLIC: Search for specific books by ISBN (GET /books/isbn/:isbn) ---
router.get('/isbn/:isbn', async (req, res) => {
    try {
        const book = await BookData.getBookByISBN(req.params.isbn);
        if (book) {
            res.json(book);
        } else {
            res.status(404).json({ message: 'Book not found.' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Failed to search by ISBN.' });
    }
});

// --- PUBLIC: Search for books by Author or Title (GET /books/search) ---
// Using query parameters for flexibility: /books/search?author=Orwell or /books/search?title=1984
router.get('/search', async (req, res) => {
    const { author, title } = req.query;
    try {
        const books = await BookData.searchBooks({ author, title });
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: 'Failed to perform search.' });
    }
});

// --- PUBLIC: Retrieve reviews/comments for specified books (GET /books/reviews/:isbn) ---
router.get('/reviews/:isbn', async (req, res) => {
    try {
        const reviews = await Review.find({ isbn: req.params.isbn }).populate('userId', 'username');
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Failed to retrieve reviews.' });
    }
});

module.exports = router;