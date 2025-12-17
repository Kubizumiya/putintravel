import { api } from './client';

export interface Tour {
  TourId: string
  Title: string
  Description: string
  BasePrice: number
  Currency: string
  DurationDays: number
  ImageUrl?: string
  City: string
  Country: string
  Status: string
}

export const fetchTours = async (params?: Record<string, string | number>) => {
  const { data } = await api.get('/tours', { params });
  return data as Tour[];
};

export const fetchTour = async (id: string) => {
  const { data } = await api.get(`/tours/${id}`);
  return data as Tour;
};

