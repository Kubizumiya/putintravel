import { Request, Response } from 'express';
import sql from 'mssql';
import { getDbPool } from '../config/database';
import { upsertTour, deleteTour } from '../services/tourService';
import { adminListOrders, updateOrderStatus } from '../services/orderService';
import {
  getAllUsers,
  getAllDestinations,
  getAllHotels,
  getAllReviews,
  getAllPromotions,
  getAllPartners,
  getAllFromTable,
  getByIdFromTable,
  createInTable,
  updateInTable,
  deleteFromTable
} from '../services/adminService';
import { validationResult } from 'express-validator';

// Tours (уже существующие)
export const getAllTours = async (_req: Request, res: Response): Promise<void> => {
  try {
    const pool = await getDbPool();
    const result = await pool.request().query(`
      SELECT t.*, d.City, d.Country
      FROM putintravel.TourPackages t
      JOIN putintravel.Destinations d ON d.DestinationId = t.DestinationId
      ORDER BY t.CreatedAt DESC
    `);
    res.json(result.recordset);
  } catch (error: any) {
    console.error('Ошибка получения туров:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения туров' });
  }
};

export const createTour = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
      return;
    }
    const tour = await upsertTour(req.body);
    res.status(201).json(tour);
  } catch (error: any) {
    console.error('Ошибка создания тура:', error);
    res.status(500).json({ message: error.message || 'Ошибка создания тура' });
  }
};

export const updateTour = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
      return;
    }
    const tour = await upsertTour(req.body, req.params.id);
    res.json(tour);
  } catch (error: any) {
    console.error('Ошибка обновления тура:', error);
    res.status(500).json({ message: error.message || 'Ошибка обновления тура' });
  }
};

export const removeTour = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteTour(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления тура:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления тура' });
  }
};

// Orders
export const getOrders = async (_req: Request, res: Response): Promise<void> => {
  try {
    const orders = await adminListOrders();
    res.json(orders);
  } catch (error: any) {
    console.error('Ошибка получения заказов:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения заказов' });
  }
};

export const changeOrderStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
      return;
    }
    await updateOrderStatus(req.params.id, req.body.status);
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка обновления статуса заказа:', error);
    res.status(500).json({ message: error.message || 'Ошибка обновления статуса заказа' });
  }
};

// Users
export const getUsers = async (_req: Request, res: Response): Promise<void> => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error: any) {
    console.error('Ошибка получения пользователей:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения пользователей' });
  }
};

export const updateUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;
    const data = req.body;
    const updated = await updateInTable('Users', userId, data, 'UserId');
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка обновления пользователя' });
  }
};

export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteFromTable('Users', req.params.userId, 'UserId');
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления пользователя:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления пользователя' });
  }
};

// Destinations
export const getDestinations = async (_req: Request, res: Response): Promise<void> => {
  try {
    const destinations = await getAllDestinations();
    res.json(destinations);
  } catch (error: any) {
    console.error('Ошибка получения направлений:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения направлений' });
  }
};

export const createDestination = async (req: Request, res: Response): Promise<void> => {
  try {
    const destination = await createInTable('Destinations', req.body);
    res.status(201).json(destination);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка создания направления' });
  }
};

export const updateDestination = async (req: Request, res: Response): Promise<void> => {
  try {
    const updated = await updateInTable('Destinations', req.params.id, req.body, 'DestinationId');
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка обновления направления' });
  }
};

export const deleteDestination = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteFromTable('Destinations', req.params.id, 'DestinationId');
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления направления:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления направления' });
  }
};

// Hotels
export const getHotels = async (_req: Request, res: Response): Promise<void> => {
  try {
    const hotels = await getAllHotels();
    res.json(hotels);
  } catch (error: any) {
    console.error('Ошибка получения отелей:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения отелей' });
  }
};

export const createHotel = async (req: Request, res: Response): Promise<void> => {
  try {
    const hotel = await createInTable('Hotels', req.body);
    res.status(201).json(hotel);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка создания отеля' });
  }
};

export const updateHotel = async (req: Request, res: Response): Promise<void> => {
  try {
    const updated = await updateInTable('Hotels', req.params.id, req.body, 'HotelId');
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка обновления отеля' });
  }
};

export const deleteHotel = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteFromTable('Hotels', req.params.id, 'HotelId');
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления отеля:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления отеля' });
  }
};

// Reviews
export const getReviews = async (_req: Request, res: Response): Promise<void> => {
  try {
    const reviews = await getAllReviews();
    res.json(reviews);
  } catch (error: any) {
    console.error('Ошибка получения отзывов:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения отзывов' });
  }
};

export const deleteReview = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteFromTable('Reviews', req.params.id, 'ReviewId');
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления отзыва:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления отзыва' });
  }
};

// Promotions
export const getPromotions = async (_req: Request, res: Response): Promise<void> => {
  try {
    const promotions = await getAllPromotions();
    res.json(promotions);
  } catch (error: any) {
    console.error('Ошибка получения акций:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения акций' });
  }
};

export const createPromotion = async (req: Request, res: Response): Promise<void> => {
  try {
    const promotion = await createInTable('Promotions', req.body);
    res.status(201).json(promotion);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка создания акции' });
  }
};

export const updatePromotion = async (req: Request, res: Response): Promise<void> => {
  try {
    const updated = await updateInTable('Promotions', req.params.id, req.body, 'PromotionId');
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка обновления акции' });
  }
};

export const deletePromotion = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteFromTable('Promotions', req.params.id, 'PromotionId');
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления акции:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления акции' });
  }
};

// Partners
export const getPartners = async (_req: Request, res: Response): Promise<void> => {
  try {
    const partners = await getAllPartners();
    res.json(partners);
  } catch (error: any) {
    console.error('Ошибка получения партнёров:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения партнёров' });
  }
};

export const createPartner = async (req: Request, res: Response): Promise<void> => {
  try {
    const partner = await createInTable('Partners', req.body);
    res.status(201).json(partner);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка создания партнёра' });
  }
};

export const updatePartner = async (req: Request, res: Response): Promise<void> => {
  try {
    const updated = await updateInTable('Partners', req.params.id, req.body, 'PartnerId');
    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ message: error.message || 'Ошибка обновления партнёра' });
  }
};

export const deletePartner = async (req: Request, res: Response): Promise<void> => {
  try {
    await deleteFromTable('Partners', req.params.id, 'PartnerId');
    res.status(204).send();
  } catch (error: any) {
    console.error('Ошибка удаления партнёра:', error);
    res.status(500).json({ message: error.message || 'Ошибка удаления партнёра' });
  }
};

