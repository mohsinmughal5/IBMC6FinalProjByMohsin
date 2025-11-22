// models/book.js

// --- 1. Preloaded Book Data ---
// In a real application, this would be loaded from a file or a configuration.
const preloadedBooks = [
    {
        isbn: "9780743273565",
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        year: 1925
    },
    {
        isbn: "9780061120084",
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        year: 1960
    },
    {
        isbn: "9780451524935",
        title: "1984",
        author: "George Orwell",
        year: 1949
    },
    {
        isbn: "9780547928227",
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        year: 1937
    }
];


// --- 2. Asynchronous Functions to Simulate Database Queries ---

// Function to simulate retrieving all books (GET /books)
const getAllBooks = async () => {
    // We use Promise.resolve() to simulate an async, non-blocking database operation
    return Promise.resolve(preloadedBooks);
};

// Function to search by ISBN (GET /books/isbn/:isbn)
const getBookByISBN = async (isbn) => {
    const book = preloadedBooks.find(b => b.isbn === isbn);
    return Promise.resolve(book);
};

// Function to search by Author or Title (GET /books/search?author=X&title=Y)
const searchBooks = async ({ author, title }) => {
    let results = preloadedBooks;

    if (author) {
        // Case-insensitive filtering by author
        const authorLower = author.toLowerCase();
        results = results.filter(b => b.author.toLowerCase().includes(authorLower));
    }

    if (title) {
        // Case-insensitive filtering by title
        const titleLower = title.toLowerCase();
        results = results.filter(b => b.title.toLowerCase().includes(titleLower));
    }

    // If both are provided, the results array will be filtered by both.
    return Promise.resolve(results);
};

module.exports = {
    getAllBooks,
    getBookByISBN,
    searchBooks
};