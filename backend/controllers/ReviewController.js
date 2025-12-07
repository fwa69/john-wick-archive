// backend/controllers/ReviewController.js
import Review from '../models/Review.js';

class ReviewController {
    // 1. 리뷰 등록 (POST)
    static async createReview(req, res) {
        try {
            const { movieId, text, rating, authorName } = req.body;

            // MongoDB에 저장
            const newReview = await Review.create({
                movieId,    // 예: 'johnwick1'
                authorId: 1, // (임시) 로그인 기능과 연동 전이라 1로 고정
                authorName: authorName || 'Anonymous',
                text,
                rating
            });

            res.status(201).json({ message: 'Success', review: newReview });
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Error saving review' });
        }
    }

    // 2. 리뷰 조회 (GET)
    static async getReviewsByMovieId(req, res) {
        try {
            const { movieId } = req.params;
            // 최신순 정렬 (createdAt: -1)
            const reviews = await Review.find({ movieId }).sort({ createdAt: -1 });
            res.status(200).json(reviews);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching reviews' });
        }
    }
}
export default ReviewController;