import { FormEvent, useEffect, useState } from 'react';
import { useAuthStore } from '../context/authStore';
import { fetchTours, Tour } from '../api/tours';
import { api } from '../api/client';

interface Order {
  OrderId: string;
  Email: string;
  TotalAmount: number;
  Status: string;
}

interface User {
  UserId: string;
  Email: string;
  RoleName: string;
  IsActive: boolean;
  CreatedAt: string;
}

interface Destination {
  DestinationId: string;
  Country: string;
  City: string;
  Description: string;
}

interface Hotel {
  HotelId: string;
  Name: string;
  Address: string;
  Rating: number;
  Country: string;
  City: string;
}

interface Review {
  ReviewId: string;
  Email: string;
  TourTitle: string;
  Rating: number;
  Comment: string;
  CreatedAt: string;
}

type Tab = 'tours' | 'orders' | 'users' | 'destinations' | 'hotels' | 'reviews' | 'promotions' | 'partners';

export const AdminPage = () => {
  const { role } = useAuthStore();
  const [activeTab, setActiveTab] = useState<Tab>('tours');
  
  const [tours, setTours] = useState<Tour[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);
  
  const [tourForm, setTourForm] = useState({
    destinationId: '',
    title: '',
    description: '',
    basePrice: 0,
    durationDays: 7,
    availableFrom: '',
    availableTo: '',
    imageUrl: ''
  });
  
  const [destinationForm, setDestinationForm] = useState({
    country: '',
    city: '',
    description: '',
    climate: '',
    bestSeason: ''
  });
  
  const [message, setMessage] = useState('');

  const loadData = async () => {
    try {
      const [tourData, orderData, userData, destData, hotelData, reviewData] = await Promise.all([
        api.get('/admin/tours').then((res) => res.data),
        api.get('/admin/orders').then((res) => res.data),
        api.get('/admin/users').then((res) => res.data),
        api.get('/admin/destinations').then((res) => res.data),
        api.get('/admin/hotels').then((res) => res.data),
        api.get('/admin/reviews').then((res) => res.data)
      ]);
      setTours(tourData);
      setOrders(orderData);
      setUsers(userData);
      setDestinations(destData);
      setHotels(hotelData);
      setReviews(reviewData);
    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
    }
  };

  useEffect(() => {
    if (role === 'admin' || role === 'manager') {
      loadData();
    }
  }, [role]);

  if (role !== 'admin' && role !== 'manager') {
    return (
      <section className="py-16 text-center">
        <p className="text-slate-500">У вас нет прав для просмотра этой страницы.</p>
      </section>
    );
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'tours', label: 'Туры' },
    { id: 'orders', label: 'Заказы' },
    { id: 'users', label: 'Пользователи' },
    { id: 'destinations', label: 'Направления' },
    { id: 'hotels', label: 'Отели' },
    { id: 'reviews', label: 'Отзывы' },
    { id: 'promotions', label: 'Акции' },
    { id: 'partners', label: 'Партнёры' }
  ];

  const saveTour = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/tours', { ...tourForm, status: 'published' });
      setMessage('Тур сохранён');
      setTourForm({ destinationId: '', title: '', description: '', basePrice: 0, durationDays: 7, availableFrom: '', availableTo: '', imageUrl: '' });
      await loadData();
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка сохранения');
    }
  };

  const deleteTour = async (id: string) => {
    if (!confirm('Удалить тур?')) return;
    try {
      await api.delete(`/admin/tours/${id}`);
      await loadData();
      setMessage('Тур удалён');
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка удаления');
    }
  };

  const saveDestination = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/destinations', destinationForm);
      setMessage('Направление создано');
      setDestinationForm({ country: '', city: '', description: '', climate: '', bestSeason: '' });
      await loadData();
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка сохранения');
    }
  };

  const deleteDestination = async (id: string) => {
    if (!confirm('Удалить направление?')) return;
    try {
      await api.delete(`/admin/destinations/${id}`);
      await loadData();
      setMessage('Направление удалено');
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка удаления');
    }
  };

  const saveHotel = async (e: FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = {
      destinationId: formData.get('destinationId') as string,
      name: formData.get('name') as string,
      address: formData.get('address') as string,
      rating: Number(formData.get('rating')),
      amenities: formData.get('amenities') as string
    };
    try {
      await api.post('/admin/hotels', data);
      setMessage('Отель создан');
      await loadData();
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка сохранения');
    }
  };

  const deleteHotel = async (id: string) => {
    if (!confirm('Удалить отель?')) return;
    try {
      await api.delete(`/admin/hotels/${id}`);
      await loadData();
      setMessage('Отель удалён');
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка удаления');
    }
  };

  const deleteReview = async (id: string) => {
    if (!confirm('Удалить отзыв?')) return;
    try {
      await api.delete(`/admin/reviews/${id}`);
      await loadData();
      setMessage('Отзыв удалён');
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка удаления');
    }
  };

  const updateOrderStatus = async (id: string, status: string) => {
    try {
      await api.patch(`/admin/orders/${id}/status`, { status });
      await loadData();
      setMessage('Статус заказа обновлён');
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка обновления');
    }
  };

  const updateUser = async (userId: string, data: Partial<User>) => {
    try {
      await api.put(`/admin/users/${userId}`, data);
      await loadData();
      setMessage('Пользователь обновлён');
    } catch (error: any) {
      setMessage(error?.response?.data?.message ?? 'Ошибка обновления');
    }
  };


  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8">
          <p className="text-sm uppercase text-secondary">Админ-панель</p>
          <h1 className="text-4xl font-bold text-primary">Управление контентом</h1>
          <p className="mt-2 text-slate-600">Полное управление всеми сущностями системы</p>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-slate-200">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'border-b-2 border-secondary text-secondary'
                    : 'text-slate-600 hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {message && (
          <div className="mb-4 rounded-lg bg-green-50 border border-green-200 p-3">
            <p className="text-sm text-green-600">{message}</p>
          </div>
        )}

        {/* Tours Tab */}
        {activeTab === 'tours' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={saveTour} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary mb-4">Создать тур</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="ID направления"
                  value={tourForm.destinationId}
                  onChange={(e) => setTourForm({ ...tourForm, destinationId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
                <input
                  type="text"
                  placeholder="Название"
                  value={tourForm.title}
                  onChange={(e) => setTourForm({ ...tourForm, title: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  required
                />
                <textarea
                  placeholder="Описание"
                  value={tourForm.description}
                  onChange={(e) => setTourForm({ ...tourForm, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  rows={4}
                  required
                />
                <input
                  type="number"
                  placeholder="Цена"
                  value={tourForm.basePrice}
                  onChange={(e) => setTourForm({ ...tourForm, basePrice: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  required
                />
                <input
                  type="number"
                  placeholder="Длительность (дней)"
                  value={tourForm.durationDays}
                  onChange={(e) => setTourForm({ ...tourForm, durationDays: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  required
                />
                <input
                  type="text"
                  placeholder="URL изображения"
                  value={tourForm.imageUrl}
                  onChange={(e) => setTourForm({ ...tourForm, imageUrl: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
                <div className="grid gap-4 md:grid-cols-2">
                  <input
                    type="date"
                    placeholder="Доступно с"
                    value={tourForm.availableFrom}
                    onChange={(e) => setTourForm({ ...tourForm, availableFrom: e.target.value })}
                    className="rounded-xl border border-slate-200 px-4 py-3"
                    required
                  />
                  <input
                    type="date"
                    placeholder="Доступно до"
                    value={tourForm.availableTo}
                    onChange={(e) => setTourForm({ ...tourForm, availableTo: e.target.value })}
                    className="rounded-xl border border-slate-200 px-4 py-3"
                    required
                  />
                </div>
                <button type="submit" className="w-full rounded-xl bg-secondary px-6 py-3 font-semibold text-white">
                  Создать тур
                </button>
              </div>
            </form>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary mb-4">Все туры ({tours.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {tours.map((tour) => (
                  <div key={tour.TourId} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                    <div className="flex-1">
                      <p className="font-semibold text-primary">{tour.Title}</p>
                      <p className="text-sm text-slate-500">{tour.City}, {tour.Country}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-sm text-slate-500">Статус: {tour.Status}</span>
                        <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={tour.Status === 'hidden'}
                            onChange={(e) => {
                              const newStatus = e.target.checked ? 'hidden' : 'published';
                              api.put(`/admin/tours/${tour.TourId}`, {
                                destinationId: tour.DestinationId,
                                title: tour.Title,
                                description: tour.Description,
                                basePrice: tour.BasePrice,
                                currency: tour.Currency || 'RUB',
                                durationDays: tour.DurationDays,
                                availableFrom: tour.AvailableFrom,
                                availableTo: tour.AvailableTo,
                                imageUrl: tour.ImageUrl,
                                status: newStatus
                              })
                                .then(() => {
                                  loadData();
                                  setMessage(`Тур ${newStatus === 'hidden' ? 'скрыт' : 'опубликован'}`);
                                })
                                .catch((error: any) => {
                                  setMessage(error?.response?.data?.message ?? 'Ошибка обновления');
                                });
                            }}
                            className="rounded"
                          />
                          <span>Скрыть</span>
                        </label>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteTour(tour.TourId)}
                      className="ml-4 rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                    >
                      Удалить
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-primary mb-4">Все заказы ({orders.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Сумма</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Статус</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.OrderId} className="border-b border-slate-100">
                      <td className="px-4 py-3">{order.Email}</td>
                      <td className="px-4 py-3 font-semibold">{Number(order.TotalAmount).toLocaleString('ru-RU')} ₽</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          order.Status === 'confirmed' ? 'bg-green-100 text-green-700' :
                          order.Status === 'cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}>
                          {order.Status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={order.Status}
                          onChange={(e) => updateOrderStatus(order.OrderId, e.target.value)}
                          className="rounded-md border border-slate-200 px-2 py-1 text-sm"
                        >
                          <option value="pending">Ожидает</option>
                          <option value="confirmed">Подтверждён</option>
                          <option value="cancelled">Отменён</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-primary mb-4">Все пользователи ({users.length})</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Роль</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Активен</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.UserId} className="border-b border-slate-100">
                      <td className="px-4 py-3">{user.Email}</td>
                      <td className="px-4 py-3">{user.RoleName}</td>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          checked={user.IsActive}
                          onChange={(e) => updateUser(user.UserId, { IsActive: e.target.checked })}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Destinations Tab */}
        {activeTab === 'destinations' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={saveDestination} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary mb-4">Создать направление</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Страна"
                  value={destinationForm.country}
                  onChange={(e) => setDestinationForm({ ...destinationForm, country: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  required
                />
                <input
                  type="text"
                  placeholder="Город"
                  value={destinationForm.city}
                  onChange={(e) => setDestinationForm({ ...destinationForm, city: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  required
                />
                <textarea
                  placeholder="Описание"
                  value={destinationForm.description}
                  onChange={(e) => setDestinationForm({ ...destinationForm, description: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  rows={3}
                />
                <input
                  type="text"
                  placeholder="Климат"
                  value={destinationForm.climate}
                  onChange={(e) => setDestinationForm({ ...destinationForm, climate: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
                <input
                  type="text"
                  placeholder="Лучший сезон"
                  value={destinationForm.bestSeason}
                  onChange={(e) => setDestinationForm({ ...destinationForm, bestSeason: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                />
                <button type="submit" className="w-full rounded-xl bg-secondary px-6 py-3 font-semibold text-white">
                  Создать
                </button>
              </div>
            </form>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary mb-4">Все направления ({destinations.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {destinations.map((dest) => (
                  <div key={dest.DestinationId} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                    <div>
                      <p className="font-semibold text-primary">{dest.City}, {dest.Country}</p>
                      <p className="text-sm text-slate-500">{dest.Description}</p>
                    </div>
                    <button
                      onClick={() => deleteDestination(dest.DestinationId)}
                      className="ml-4 rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                    >
                      Удалить
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Hotels Tab */}
        {activeTab === 'hotels' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form onSubmit={saveHotel} className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary mb-4">Создать отель</h2>
              <div className="space-y-4">
                <select
                  name="destinationId"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3"
                  required
                >
                  <option value="">Выберите направление</option>
                  {destinations.map((dest) => (
                    <option key={dest.DestinationId} value={dest.DestinationId}>
                      {dest.City}, {dest.Country}
                    </option>
                  ))}
                </select>
                <input type="text" name="name" placeholder="Название отеля" className="w-full rounded-xl border border-slate-200 px-4 py-3" required />
                <input type="text" name="address" placeholder="Адрес" className="w-full rounded-xl border border-slate-200 px-4 py-3" />
                <input type="number" name="rating" placeholder="Рейтинг (0-5)" step="0.1" min="0" max="5" className="w-full rounded-xl border border-slate-200 px-4 py-3" />
                <input type="text" name="amenities" placeholder="Удобства" className="w-full rounded-xl border border-slate-200 px-4 py-3" />
                <button type="submit" className="w-full rounded-xl bg-secondary px-6 py-3 font-semibold text-white">
                  Создать
                </button>
              </div>
            </form>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-primary mb-4">Все отели ({hotels.length})</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {hotels.map((hotel) => (
                  <div key={hotel.HotelId} className="flex items-center justify-between rounded-xl border border-slate-100 px-4 py-3">
                    <div>
                      <p className="font-semibold text-primary">{hotel.Name}</p>
                      <p className="text-sm text-slate-500">{hotel.City}, {hotel.Country}</p>
                      <p className="text-sm text-slate-500">Рейтинг: {hotel.Rating}</p>
                    </div>
                    <button
                      onClick={() => deleteHotel(hotel.HotelId)}
                      className="ml-4 rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                    >
                      Удалить
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-primary mb-4">Все отзывы ({reviews.length})</h2>
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.ReviewId} className="flex items-start justify-between rounded-xl border border-slate-100 px-4 py-3">
                  <div className="flex-1">
                    <p className="font-semibold text-primary">{review.TourTitle}</p>
                    <p className="text-sm text-slate-500">От: {review.Email}</p>
                    <p className="text-sm text-slate-500">Рейтинг: {'⭐'.repeat(review.Rating)}</p>
                    <p className="mt-2 text-slate-700">{review.Comment}</p>
                  </div>
                  <button
                    onClick={() => deleteReview(review.ReviewId)}
                    className="ml-4 rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
                  >
                    Удалить
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Promotions Tab */}
        {activeTab === 'promotions' && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-primary mb-4">Акции</h2>
            <p className="text-slate-500">Функционал в разработке</p>
          </div>
        )}

        {/* Partners Tab */}
        {activeTab === 'partners' && (
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-primary mb-4">Партнёры</h2>
            <p className="text-slate-500">Функционал в разработке</p>
          </div>
        )}
      </div>
    </section>
  );
};
