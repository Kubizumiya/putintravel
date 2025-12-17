import sql from 'mssql';
import { getDbPool } from '../config/database';

export const createOrder = async (payload: {
  userId: string
  contactEmail: string
  contactPhone: string
  items: Array<{ tourId: string, quantity: number, unitPrice: number }>
}) => {
  const pool = await getDbPool();
  const transaction = new sql.Transaction(pool);
  await transaction.begin();

  try {
    const orderResult = await transaction.request()
      .input('userId', sql.UniqueIdentifier, payload.userId)
      .input('email', sql.NVarChar, payload.contactEmail)
      .input('phone', sql.NVarChar, payload.contactPhone)
      .input('total', sql.Decimal(12, 2), payload.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0))
      .query(`
        INSERT INTO putintravel.Orders (UserId, ContactEmail, ContactPhone, TotalAmount, Status)
        OUTPUT INSERTED.*
        VALUES (@userId, @email, @phone, @total, 'pending')
      `);

    const order = orderResult.recordset[0];

    for (const item of payload.items) {
      await transaction.request()
        .input('orderId', sql.UniqueIdentifier, order.OrderId)
        .input('tourId', sql.UniqueIdentifier, item.tourId)
        .input('quantity', sql.Int, item.quantity)
        .input('price', sql.Decimal(10, 2), item.unitPrice)
        .query(`
          INSERT INTO putintravel.OrderItems (OrderId, TourId, Quantity, UnitPrice)
          VALUES (@orderId, @tourId, @quantity, @price)
        `);
    }

    await transaction.commit();
    return order;
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

export const listOrdersByUser = async (userId: string) => {
  const pool = await getDbPool();
  const result = await pool.request()
    .input('userId', sql.UniqueIdentifier, userId)
    .query(`
      SELECT o.OrderId, o.Status, o.TotalAmount, o.CreatedAt,
             JSON_QUERY((
               SELECT oi.OrderItemId, oi.Quantity, oi.UnitPrice, t.Title
               FROM putintravel.OrderItems oi
               JOIN putintravel.TourPackages t ON t.TourId = oi.TourId
               WHERE oi.OrderId = o.OrderId
               FOR JSON PATH
             )) AS Items
      FROM putintravel.Orders o
      WHERE o.UserId = @userId
      ORDER BY o.CreatedAt DESC
    `);

  return result.recordset;
};

export const adminListOrders = async () => {
  const pool = await getDbPool();
  const result = await pool.request().query(`
    SELECT o.OrderId, u.Email, o.TotalAmount, o.Status, o.CreatedAt
    FROM putintravel.Orders o
    JOIN putintravel.Users u ON u.UserId = o.UserId
    ORDER BY o.CreatedAt DESC
  `);
  return result.recordset;
};

export const updateOrderStatus = async (orderId: string, status: string) => {
  const pool = await getDbPool();
  await pool.request()
    .input('orderId', sql.UniqueIdentifier, orderId)
    .input('status', sql.NVarChar, status)
    .query(`
      UPDATE putintravel.Orders
      SET Status = @status, UpdatedAt = SYSDATETIME()
      WHERE OrderId = @orderId
    `);
};

