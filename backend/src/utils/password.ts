// Упрощённая версия без хеширования (для учебного проекта)
// В продакшене обязательно использовать хеширование!

export const hashPassword = async (plain: string): Promise<string> => {
  // Сохраняем пароль как есть (без хеширования)
  return plain;
};

export const comparePassword = async (plain: string, stored: string): Promise<boolean> => {
  // Простое сравнение паролей
  return plain === stored;
};

