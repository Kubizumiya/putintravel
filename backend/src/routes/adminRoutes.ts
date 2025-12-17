import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate, authorize } from '../middleware/auth';
import {
  changeOrderStatus,
  createTour,
  getAllTours,
  getOrders,
  removeTour,
  updateTour,
  getUsers,
  updateUser,
  deleteUser,
  getDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
  getHotels,
  createHotel,
  updateHotel,
  deleteHotel,
  getReviews,
  deleteReview,
  getPromotions,
  createPromotion,
  updatePromotion,
  deletePromotion,
  getPartners,
  createPartner,
  updatePartner,
  deletePartner
} from '../controllers/adminController';

const router = Router();

router.use(authenticate, authorize(['admin', 'manager']));

const tourValidators = [
  body('destinationId').isUUID(),
  body('title').isLength({ min: 3 }),
  body('description').isLength({ min: 10 }),
  body('basePrice').isFloat({ min: 0 }),
  body('durationDays').isInt({ min: 1 }),
  body('availableFrom').isISO8601(),
  body('availableTo').isISO8601(),
  body('status').optional().isIn(['draft', 'published', 'hidden'])
];

// Tours
router.get('/tours', getAllTours);
router.post('/tours', tourValidators, createTour);
router.put('/tours/:id', tourValidators, updateTour);
router.delete('/tours/:id', removeTour);

// Orders
router.get('/orders', getOrders);
router.patch(
  '/orders/:id/status',
  body('status').isIn(['pending', 'confirmed', 'cancelled']),
  changeOrderStatus
);

// Users
router.get('/users', getUsers);
router.put('/users/:userId', updateUser);
router.delete('/users/:userId', deleteUser);

// Destinations
router.get('/destinations', getDestinations);
router.post('/destinations', createDestination);
router.put('/destinations/:id', updateDestination);
router.delete('/destinations/:id', deleteDestination);

// Hotels
router.get('/hotels', getHotels);
router.post('/hotels', createHotel);
router.put('/hotels/:id', updateHotel);
router.delete('/hotels/:id', deleteHotel);

// Reviews
router.get('/reviews', getReviews);
router.delete('/reviews/:id', deleteReview);

// Promotions
router.get('/promotions', getPromotions);
router.post('/promotions', createPromotion);
router.put('/promotions/:id', updatePromotion);
router.delete('/promotions/:id', deletePromotion);

// Partners
router.get('/partners', getPartners);
router.post('/partners', createPartner);
router.put('/partners/:id', updatePartner);
router.delete('/partners/:id', deletePartner);

export default router;

