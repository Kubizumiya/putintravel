import sql from 'mssql';
import { getDbPool } from '../config/database';

export interface TourFilter {
  search?: string
  destination?: string
  minPrice?: number
  maxPrice?: number
  minDuration?: number
  maxDuration?: number
  status?: string
}

export const listTours = async (filter: TourFilter) => {
  const pool = await getDbPool();
  let query = `
    SELECT t.TourId, t.Title, t.Description, t.BasePrice, t.Currency,
           t.DurationDays, t.ImageUrl, d.City, d.Country, t.Status
    FROM putintravel.TourPackages t
    JOIN putintravel.Destinations d ON d.DestinationId = t.DestinationId
    WHERE 1=1
  `;
  const request = pool.request();

  if (filter.search) {
    query += ' AND (t.Title LIKE @search OR d.City LIKE @search OR d.Country LIKE @search)';
    request.input('search', sql.NVarChar, `%${filter.search}%`);
  }
  if (filter.destination) {
    query += ' AND d.City = @destination';
    request.input('destination', sql.NVarChar, filter.destination);
  }
  if (filter.minPrice !== undefined) {
    query += ' AND t.BasePrice >= @minPrice';
    request.input('minPrice', sql.Decimal(10, 2), filter.minPrice);
  }
  if (filter.maxPrice !== undefined) {
    query += ' AND t.BasePrice <= @maxPrice';
    request.input('maxPrice', sql.Decimal(10, 2), filter.maxPrice);
  }
  if (filter.minDuration !== undefined) {
    query += ' AND t.DurationDays >= @minDuration';
    request.input('minDuration', sql.Int, filter.minDuration);
  }
  if (filter.maxDuration !== undefined) {
    query += ' AND t.DurationDays <= @maxDuration';
    request.input('maxDuration', sql.Int, filter.maxDuration);
  }
  if (filter.status) {
    query += ' AND t.Status = @status';
    request.input('status', sql.NVarChar, filter.status);
  }

  query += ' ORDER BY t.CreatedAt DESC';

  const result = await request.query(query);
  return result.recordset;
};

export const getTourById = async (tourId: string) => {
  const pool = await getDbPool();
  const result = await pool
    .request()
    .input('tourId', sql.UniqueIdentifier, tourId)
    .query(`
      SELECT t.*, d.City, d.Country, h.Name AS HotelName
      FROM putintravel.TourPackages t
      JOIN putintravel.Destinations d ON d.DestinationId = t.DestinationId
      LEFT JOIN putintravel.Hotels h ON h.HotelId = t.HotelId
      WHERE t.TourId = @tourId
    `);

  return result.recordset[0] ?? null;
};

export const upsertTour = async (payload: any, tourId?: string) => {
  const pool = await getDbPool();
  const request = pool.request()
    .input('destinationId', sql.UniqueIdentifier, payload.destinationId)
    .input('hotelId', sql.UniqueIdentifier, payload.hotelId ?? null)
    .input('title', sql.NVarChar, payload.title)
    .input('description', sql.NVarChar(sql.MAX), payload.description)
    .input('price', sql.Decimal(10, 2), payload.basePrice)
    .input('currency', sql.NVarChar, payload.currency ?? 'RUB')
    .input('duration', sql.Int, payload.durationDays)
    .input('availableFrom', sql.Date, payload.availableFrom)
    .input('availableTo', sql.Date, payload.availableTo)
    .input('imageUrl', sql.NVarChar, payload.imageUrl ?? null)
    .input('status', sql.NVarChar, payload.status ?? 'draft');

  if (tourId) {
    request.input('tourId', sql.UniqueIdentifier, tourId);
    const result = await request.query(`
      UPDATE putintravel.TourPackages
      SET DestinationId = @destinationId,
          HotelId = @hotelId,
          Title = @title,
          Description = @description,
          BasePrice = @price,
          Currency = @currency,
          DurationDays = @duration,
          AvailableFrom = @availableFrom,
          AvailableTo = @availableTo,
          ImageUrl = @imageUrl,
          Status = @status,
          UpdatedAt = SYSDATETIME()
      OUTPUT INSERTED.*
      WHERE TourId = @tourId
    `);
    return result.recordset[0];
  }

  const result = await request.query(`
    INSERT INTO putintravel.TourPackages
    (DestinationId, HotelId, Title, Description, BasePrice, Currency, DurationDays,
     AvailableFrom, AvailableTo, ImageUrl, Status)
    OUTPUT INSERTED.*
    VALUES (@destinationId, @hotelId, @title, @description, @price, @currency, @duration,
            @availableFrom, @availableTo, @imageUrl, @status)
  `);
  return result.recordset[0];
};

export const deleteTour = async (tourId: string) => {
  const pool = await getDbPool();
  await pool.request().input('tourId', sql.UniqueIdentifier, tourId)
    .query('DELETE FROM putintravel.TourPackages WHERE TourId = @tourId');
};

