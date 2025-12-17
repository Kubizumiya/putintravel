import { Router } from 'express';
import { body } from 'express-validator';
import { authenticate } from '../middleware/auth';
import { createOrderController, getMyOrders } from '../controllers/orderController';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  body('contactEmail').isEmail(),
  body('contactPhone').isString().isLength({ min: 7 }),
  body('items').isArray({ min: 1 }),
  body('items.*.tourId').isUUID(),
  body('items.*.quantity').isInt({ min: 1 }),
  body('items.*.unitPrice').isFloat({ min: 0 }),
  createOrderController
);

router.get('/', getMyOrders);

export default router;

