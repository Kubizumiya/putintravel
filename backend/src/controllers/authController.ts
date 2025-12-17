import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { comparePassword, hashPassword } from '../utils/password';
import { signToken } from '../utils/jwt';
import { createUser, getUserByEmail, getUserById, updatePassword } from '../services/userService';
import { AuthRequest } from '../middleware/auth';

export const register = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
    return;
  }

  const { email, password } = req.body;

  const existing = await getUserByEmail(email);
  if (existing) {
    res.status(409).json({ message: 'Пользователь уже существует' });
    return;
  }

  const passwordHash = await hashPassword(password);
  const user = await createUser({ email, passwordHash });

  const token = signToken({ userId: user.UserId, role: 'customer' });
  res.status(201).json({ token });
};

export const login = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
    return;
  }

  const { email, password } = req.body;
  const user = await getUserByEmail(email);
  if (!user) {
    res.status(401).json({ message: 'Неверные учетные данные' });
    return;
  }

  const match = await comparePassword(password, user.PasswordHash);
  if (!match) {
    res.status(401).json({ message: 'Неверные учетные данные' });
    return;
  }

  const token = signToken({ userId: user.UserId, role: user.RoleName ?? 'customer' });
  res.json({ token, role: user.RoleName });
};

export const me = async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ message: 'Требуется авторизация' });
    return;
  }

  const user = await getUserById(req.user.userId);
  if (!user) {
    res.status(404).json({ message: 'Пользователь не найден' });
    return;
  }

  res.json({
    userId: user.UserId,
    email: user.Email,
    role: user.RoleName
  });
};

export const forgotPassword = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
    return;
  }

  const { email } = req.body;
  const user = await getUserByEmail(email);
  
  // Для безопасности всегда возвращаем успех, даже если пользователь не найден
  // Это предотвращает перебор email'ов
  if (!user) {
    res.json({ message: 'Если email существует, инструкции отправлены' });
    return;
  }

  // Генерируем токен сброса (в реальном приложении нужно сохранить в БД с датой истечения)
  const crypto = require('crypto');
  const resetToken = crypto.randomBytes(32).toString('hex');
  
  // В реальном приложении здесь нужно:
  // 1. Сохранить resetToken в БД с датой истечения (например, 1 час)
  // 2. Отправить email с ссылкой вида: /reset-password?token=...
  
  // Для демо просто возвращаем токен (в продакшене НЕ ДЕЛАТЬ ТАК!)
  console.log(`Reset token for ${email}: ${resetToken}`);
  
  res.json({ 
    message: 'Если email существует, инструкции отправлены',
    // В реальном приложении НЕ возвращать токен в ответе!
    // Для демо возвращаем, чтобы можно было протестировать
    resetLink: `/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`
  });
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400).json({ message: 'Ошибка валидации', errors: errors.array() });
    return;
  }

  const { token, password, email } = req.body;
  
  if (!token || !password) {
    res.status(400).json({ message: 'Токен и пароль обязательны' });
    return;
  }

  // В реальном приложении нужно:
  // 1. Найти пользователя по токену в БД
  // 2. Проверить, что токен не истёк
  // 3. Обновить пароль
  // 4. Удалить токен
  
  // Упрощённая версия для демо - используем email из запроса
  let user;
  if (email) {
    user = await getUserByEmail(email);
  }
  
  if (!user) {
    res.status(400).json({ message: 'Неверный или истёкший токен' });
    return;
  }

  const passwordHash = await hashPassword(password);
  await updatePassword(user.UserId, passwordHash);

  res.json({ message: 'Пароль успешно изменён' });
};

