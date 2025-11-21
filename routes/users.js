// routes/users.js
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const Review = require('../models/review');
const authenticateJWT = require('../middleware/auth');
const checkReviewOwnership = require('../middleware/ownership');

const router = express.Router();

// --- PUBLIC: Register User (POST /users/register) ---
router.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        let user = await User.findOne({ username });
        if (user) {
            return res.status(400).json({ message: 'User already exists.' });
        }
        
        user = await User.create({ username, password });
        res.status(201).json({ message: 'User registered successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Registration failed.' });
    }
});

// --- PUBLIC: Login User (POST /users/login) ---
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // Create JWT payload (keep it light)
        const payload = { id: user._id, username: user.username };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token, message: 'Login successful.' });
    } catch (error) {
        res.status(500).json({ message: 'Login failed.' });
    }
});

// --- PRIVATE: Add a new Review (POST /users/reviews/:isbn) ---
router.post('/reviews/:isbn', authenticateJWT, async (req, res) => {
    const { reviewText, rating } = req.body;
    const { isbn } = req.params;
    const userId = req.user.id; 

    try {
        // NOTE: In a real app, you'd check if the ISBN is valid/exists in the book data here.
        const newReview = await Review.create({ isbn, userId, reviewText, rating });
        res.status(201).json({ message: 'Review added successfully.', review: newReview });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add review.' });
    }
});

// --- PRIVATE: Modify a Review (PUT /users/reviews/:reviewId) ---
router.put('/reviews/:reviewId', authenticateJWT, checkReviewOwnership, async (req, res) => {
    const { reviewText, rating } = req.body;
    
    // req.review is populated by checkReviewOwnership middleware
    const review = req.review; 

    review.reviewText = reviewText || review.reviewText;
    review.rating = rating || review.rating;
    
    try {
        const updatedReview = await review.save();
        res.json({ message: 'Review updated successfully.', review: updatedReview });
    } catch (error) {
        res.status(500).json({ message: 'Failed to update review.' });
    }
});

// --- PRIVATE: Delete a Review (DELETE /users/reviews/:reviewId) ---
router.delete('/reviews/:reviewId', authenticateJWT, checkReviewOwnership, async (req, res) => {
    // Ownership is confirmed, proceed with deletion
    try {
        await Review.deleteOne({ _id: req.params.reviewId });
        res.json({ message: 'Review deleted successfully.' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete review.' });
    }
});

module.exports = router;