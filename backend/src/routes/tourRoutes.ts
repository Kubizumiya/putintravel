import { Router } from 'express';
import { body } from 'express-validator';
import { getTour, getTours, getTourReviews, createTourReview } from '../controllers/tourController';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', getTours);
router.get('/:id', getTour);
router.get('/:id/reviews', getTourReviews);
router.post(
  '/:id/reviews',
  authenticate,
  [
    body('rating').isInt({ min: 1, max: 5 }).withMessage('Рейтинг должен быть от 1 до 5'),
    body('comment').optional().isLength({ max: 1000 }).withMessage('Комментарий слишком длинный')
  ],
  createTourReview
);

export default router;

