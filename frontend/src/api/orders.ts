import { api } from './client';

export const createOrder = async (payload: {
  contactEmail: string
  contactPhone: string
  items: Array<{ tourId: string, quantity: number, unitPrice: number }>
}) => {
  const { data } = await api.post('/orders', payload);
  return data;
};

export const fetchMyOrders = async () => {
  const { data } = await api.get('/orders');
  return data;
};

