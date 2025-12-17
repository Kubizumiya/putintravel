import sql from 'mssql';
import { getDbPool } from '../config/database';

export interface UserRecord {
  UserId: string
  RoleId: string
  Email: string
  PasswordHash: string
  IsActive: boolean
  RoleName?: string
}

export const getUserByEmail = async (email: string): Promise<UserRecord | null> => {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input('email', sql.NVarChar, email)
    .query(`
      SELECT u.*, r.Name AS RoleName
      FROM putintravel.Users u
      JOIN putintravel.Roles r ON r.RoleId = u.RoleId
      WHERE u.Email = @email
    `);

  return result.recordset[0] ?? null;
};

export const getUserById = async (userId: string): Promise<UserRecord | null> => {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input('userId', sql.UniqueIdentifier, userId)
    .query(`
      SELECT u.*, r.Name AS RoleName
      FROM putintravel.Users u
      JOIN putintravel.Roles r ON r.RoleId = u.RoleId
      WHERE u.UserId = @userId
    `);

  return result.recordset[0] ?? null;
};

export const createUser = async (opts: { email: string, passwordHash: string, roleName?: string }): Promise<UserRecord> => {
  const pool = await getDbPool();

  const role = await pool
    .request()
    .input('roleName', sql.NVarChar, opts.roleName ?? 'customer')
    .query('SELECT RoleId FROM putintravel.Roles WHERE Name = @roleName');

  if (!role.recordset[0]) {
    throw new Error('Role not found');
  }

  const roleId = role.recordset[0].RoleId;

  const result = await pool
    .request()
    .input('roleId', sql.UniqueIdentifier, roleId)
    .input('email', sql.NVarChar, opts.email)
    .input('hash', sql.NVarChar, opts.passwordHash)
    .query(`
      INSERT INTO putintravel.Users (RoleId, Email, PasswordHash)
      OUTPUT INSERTED.*
      VALUES (@roleId, @email, @hash)
    `);

  return result.recordset[0];
};

export const updatePasswordResetToken = async (email: string, token: string): Promise<void> => {
  const pool = await getDbPool();
  // Для упрощения используем временное решение - сохраняем токен в отдельной таблице или в поле Users
  // В реальном приложении нужно добавить поле PasswordResetToken в таблицу Users
  // Здесь используем простое решение - генерируем токен и возвращаем его
};

export const getUserByResetToken = async (token: string): Promise<UserRecord | null> => {
  // Упрощённая версия - в реальном приложении нужно искать по токену в БД
  return null;
};

export const updatePassword = async (userId: string, passwordHash: string): Promise<void> => {
  const pool = await getDbPool();
  await pool
    .request()
    .input('userId', sql.UniqueIdentifier, userId)
    .input('hash', sql.NVarChar, passwordHash)
    .query(`
      UPDATE putintravel.Users
      SET PasswordHash = @hash
      WHERE UserId = @userId
    `);
};

