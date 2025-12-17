import sql from 'mssql';
import { getDbPool } from '../config/database';

// Универсальные функции для работы с любыми таблицами

export const getAllFromTable = async (tableName: string): Promise<any[]> => {
  const pool = await getDbPool();
  const result = await pool.request().query(`SELECT * FROM putintravel.${tableName}`);
  return result.recordset;
};

export const getByIdFromTable = async (tableName: string, id: string, idColumn: string = 'Id'): Promise<any | null> => {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input('id', sql.UniqueIdentifier, id)
    .query(`SELECT * FROM putintravel.${tableName} WHERE ${idColumn} = @id`);
  return result.recordset[0] ?? null;
};

const getSqlType = (value: any, columnName: string): any => {
  // UUID
  if (typeof value === 'string' && value.length === 36 && value.includes('-')) {
    return sql.UniqueIdentifier;
  }
  
  // Boolean (BIT)
  if (typeof value === 'boolean') {
    return sql.Bit;
  }
  
  // Number
  if (typeof value === 'number') {
    // Проверяем по имени колонки для DECIMAL
    if (columnName.toLowerCase().includes('rating') && !columnName.toLowerCase().includes('days')) {
      return sql.Decimal(3, 2);
    }
    if (columnName.toLowerCase().includes('price') || columnName.toLowerCase().includes('amount') || 
        columnName.toLowerCase().includes('cost')) {
      return sql.Decimal(10, 2);
    }
    // INT для остальных чисел
    return sql.Int;
  }
  
  // Date
  if (value instanceof Date || (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value))) {
    return sql.Date;
  }
  
  // String (по умолчанию) - используем NVarChar с ограничением длины
  const maxLength = 500; // Безопасное значение
  return sql.NVarChar(maxLength);
};

export const createInTable = async (tableName: string, data: Record<string, any>): Promise<any> => {
  const pool = await getDbPool();
  const request = pool.request();
  
  // Фильтруем только валидные значения
  const columns = Object.keys(data).filter(k => {
    const val = data[k];
    return val !== undefined && val !== null && val !== '';
  });
  
  if (columns.length === 0) {
    throw new Error('Нет данных для вставки');
  }
  
  const values = columns.map((col, idx) => `@p${idx}`);
  
  columns.forEach((col, idx) => {
    const value = data[col];
    const sqlType = getSqlType(value, col);
    try {
      request.input(`p${idx}`, sqlType, value === '' ? null : value);
    } catch (err) {
      console.error(`Ошибка при добавлении параметра ${col}:`, err);
      throw new Error(`Неверный тип данных для поля ${col}`);
    }
  });
  
  const query = `
    INSERT INTO putintravel.${tableName} (${columns.join(', ')})
    OUTPUT INSERTED.*
    VALUES (${values.join(', ')})
  `;
  
  try {
    const result = await request.query(query);
    return result.recordset[0];
  } catch (err: any) {
    console.error('Ошибка SQL запроса:', err);
    throw new Error(err.message || 'Ошибка выполнения SQL запроса');
  }
};

export const updateInTable = async (
  tableName: string,
  id: string,
  data: Record<string, any>,
  idColumn: string = 'Id'
): Promise<any> => {
  const pool = await getDbPool();
  const request = pool.request();
  
  const updateColumns = Object.keys(data)
    .filter(k => {
      const val = data[k];
      return val !== undefined && val !== null && k !== idColumn;
    });
  
  if (updateColumns.length === 0) {
    throw new Error('Нет данных для обновления');
  }
  
  const updates = updateColumns.map((col, idx) => `${col} = @p${idx}`);
  
  updateColumns.forEach((col, idx) => {
    const value = data[col];
    const sqlType = getSqlType(value, col);
    try {
      request.input(`p${idx}`, sqlType, value === '' ? null : value);
    } catch (err) {
      console.error(`Ошибка при добавлении параметра ${col}:`, err);
      throw new Error(`Неверный тип данных для поля ${col}`);
    }
  });
  
  request.input('id', sql.UniqueIdentifier, id);
  
  const query = `
    UPDATE putintravel.${tableName}
    SET ${updates.join(', ')}
    OUTPUT INSERTED.*
    WHERE ${idColumn} = @id
  `;
  
  try {
    const result = await request.query(query);
    return result.recordset[0];
  } catch (err: any) {
    console.error('Ошибка SQL запроса:', err);
    throw new Error(err.message || 'Ошибка выполнения SQL запроса');
  }
};

export const deleteFromTable = async (tableName: string, id: string, idColumn: string = 'Id'): Promise<void> => {
  const pool = await getDbPool();
  await pool
    .request()
    .input('id', sql.UniqueIdentifier, id)
    .query(`DELETE FROM putintravel.${tableName} WHERE ${idColumn} = @id`);
};

// Специфичные функции для основных таблиц

export const getAllUsers = async () => {
  const pool = await getDbPool();
  const result = await pool.request().query(`
    SELECT u.*, r.Name AS RoleName
    FROM putintravel.Users u
    JOIN putintravel.Roles r ON r.RoleId = u.RoleId
    ORDER BY u.CreatedAt DESC
  `);
  return result.recordset;
};

export const getAllDestinations = async () => {
  return getAllFromTable('Destinations');
};

export const getAllHotels = async () => {
  const pool = await getDbPool();
  const result = await pool.request().query(`
    SELECT h.*, d.Country, d.City
    FROM putintravel.Hotels h
    JOIN putintravel.Destinations d ON d.DestinationId = h.DestinationId
  `);
  return result.recordset;
};

export const getAllReviews = async () => {
  const pool = await getDbPool();
  const result = await pool.request().query(`
    SELECT r.*, u.Email, t.Title AS TourTitle
    FROM putintravel.Reviews r
    LEFT JOIN putintravel.Users u ON u.UserId = r.UserId
    LEFT JOIN putintravel.TourPackages t ON t.TourId = r.TourId
    ORDER BY r.CreatedAt DESC
  `);
  return result.recordset;
};

export const getAllPromotions = async () => {
  return getAllFromTable('Promotions');
};

export const getAllPartners = async () => {
  return getAllFromTable('Partners');
};

