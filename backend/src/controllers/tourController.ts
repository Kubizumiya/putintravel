import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { listTours, getTourById } from '../services/tourService';
import { AuthRequest } from '../middleware/auth';
import sql from 'mssql';
import { getDbPool } from '../config/database';

export const getTours = async (req: Request, res: Response): Promise<void> => {
  const tours = await listTours({
    search: req.query.search as string,
    destination: req.query.destination as string,
    minPrice: req.query.minPrice ? Number(req.query.minPrice) : undefined,
    maxPrice: req.query.maxPrice ? Number(req.query.maxPrice) : undefined,
    minDuration: req.query.minDuration ? Number(req.query.minDuration) : undefined,
    maxDuration: req.query.maxDuration ? Number(req.query.maxDuration) : undefined,
    status: 'published'
  });
  res.json(tours);
};

export const getTour = async (req: Request, res: Response): Promise<void> => {
  const tour = await getTourById(req.params.id);
  if (!tour) {
    res.status(404).json({ message: 'Тур не найден' });
    return;
  }
  res.json(tour);
};

export const getTourReviews = async (req: Request, res: Response): Promise<void> => {
  try {
    const pool = await getDbPool();
    const result = await pool
      .request()
      .input('tourId', sql.UniqueIdentifier, req.params.id)
      .query(`
        SELECT r.*, u.Email
        FROM putintravel.Reviews r
        LEFT JOIN putintravel.Users u ON u.UserId = r.UserId
        WHERE r.TourId = @tourId AND r.IsApproved = 1
        ORDER BY r.CreatedAt DESC
      `);
    res.json(result.recordset);
  } catch (error: any) {
    console.error('Ошибка получения отзывов:', error);
    res.status(500).json({ message: error.message || 'Ошибка получения отзывов' });
  }
};

export const createTourReview = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
      return;
    }

    const { rating, comment } = req.body;
    
    if (!req.user?.userId) {
      res.status(401).json({ message: 'Необходима авторизация' });
      return;
    }

    const userId = req.user.userId;

    const pool = await getDbPool();
    const result = await pool
      .request()
      .input('tourId', sql.UniqueIdentifier, req.params.id)
      .input('userId', sql.UniqueIdentifier, userId)
      .input('rating', sql.TinyInt, rating)
      .input('comment', sql.NVarChar(sql.MAX), comment || '')
      .query(`
        INSERT INTO putintravel.Reviews (TourId, UserId, Rating, Comment, IsApproved)
        OUTPUT INSERTED.*
        VALUES (@tourId, @userId, @rating, @comment, 1)
      `);
    
    res.status(201).json(result.recordset[0]);
  } catch (error: any) {
    console.error('Ошибка создания отзыва:', error);
    res.status(500).json({ message: error.message || 'Ошибка создания отзыва' });
  }
};

export const validateAdminTour = (req: Request, res: Response, next: () => void): void => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
    return;
  }
  next();
};

