import { api } from './client';

export interface Review {
  ReviewId: string;
  TourId: string;
  UserId: string;
  Rating: number;
  Comment: string;
  PhotoUrl?: string;
  CreatedAt: string;
  Email?: string;
  TourTitle?: string;
}

export const fetchReviews = async (tourId: string): Promise<Review[]> => {
  const { data } = await api.get(`/tours/${tourId}/reviews`);
  return data;
};

export const createReview = async (tourId: string, review: { rating: number; comment: string }): Promise<Review> => {
  const { data } = await api.post(`/tours/${tourId}/reviews`, review);
  return data;
};

