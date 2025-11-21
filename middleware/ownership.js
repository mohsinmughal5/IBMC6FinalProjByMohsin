// middleware/ownership.js
const Review = require('../models/review');

const checkReviewOwnership = async (req, res, next) => {
    try {
        const reviewId = req.params.reviewId;
        const userId = req.user.id; // From the JWT payload

        const review = await Review.findById(reviewId);

        if (!review) {
            return res.status(404).json({ message: 'Review not found.' });
        }

        // Convert Mongoose ID (ObjectId) to string for comparison
        if (review.userId.toString() !== userId) {
            return res.status(403).json({ message: 'Forbidden. You can only modify/delete your own reviews.' });
        }

        // If ownership is confirmed
        req.review = review; // Pass the retrieved review to the route handler
        next();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during ownership check.' });
    }
};

module.exports = checkReviewOwnership;