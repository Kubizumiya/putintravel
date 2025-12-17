import { Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth';
import { createOrder, listOrdersByUser } from '../services/orderService';

export const createOrderController = async (req: AuthRequest, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
    return;
  }

  if (!req.user) {
    res.status(401).json({ message: 'Требуется авторизация' });
    return;
  }

  const order = await createOrder({
    userId: req.user.userId,
    contactEmail: req.body.contactEmail,
    contactPhone: req.body.contactPhone,
    items: req.body.items
  });

  res.status(201).json(order);
};

export const getMyOrders = async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ message: 'Требуется авторизация' });
    return;
  }
  const orders = await listOrdersByUser(req.user.userId);
  res.json(orders);
};

