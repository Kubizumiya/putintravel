import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchTour, Tour } from '../api/tours';
import { fetchReviews, createReview, Review } from '../api/reviews';
import { BookingModal } from '../components/BookingModal';
import { useAuthStore } from '../context/authStore';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

export const TourDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { token } = useAuthStore();
  const [tour, setTour] = useState<Tour | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Tour | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      fetchTour(id).catch(() => null),
      fetchReviews(id).catch(() => [])
    ]).then(([tourData, reviewsData]) => {
      setTour(tourData);
      setReviews(reviewsData as Review[]);
      setLoading(false);
    });
  }, [id]);

  const handleSubmitReview = async () => {
    if (!id || !token) {
      alert('Войдите в аккаунт для оставления отзыва');
      return;
    }
    setSubmittingReview(true);
    try {
      const newReview = await createReview(id, {
        rating: reviewRating,
        comment: reviewComment
      });
      setReviews([newReview, ...reviews]);
      setReviewComment('');
      setReviewRating(5);
      setShowReviewForm(false);
    } catch (error: any) {
      alert(error?.response?.data?.message ?? 'Ошибка создания отзыва');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-slate-500">Загрузка...</p>
        </div>
      </section>
    );
  }

  if (!tour) {
    return (
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-center text-slate-500">Тур не найден</p>
          <button onClick={() => navigate('/catalog')} className="mt-4 text-secondary underline">
            Вернуться в каталог
          </button>
        </div>
      </section>
    );
  }

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + r.Rating, 0) / reviews.length
    : 0;

  // Функция для получения координат города для Яндекс Карт [широта, долгота]
  const getCityCoordinates = (city: string, country: string): [number, number] => {
    const cityKey = `${city}, ${country}`.toLowerCase();
    const coordinates: Record<string, [number, number]> = {
      'сочи, россия': [43.6028, 39.7342], // [широта, долгота]
      'алтай, россия': [51.9581, 85.9603],
      'дубай, оаэ': [25.2048, 55.2708],
      'байкал, россия': [53.2001, 107.5300],
      'казань, россия': [55.8304, 49.0661],
      'крым, россия': [44.9521, 34.1024],
      'краснодар, россия': [45.0355, 38.9753],
      'москва, россия': [55.7558, 37.6173],
      'санкт-петербург, россия': [59.9343, 30.3351],
    };
    return coordinates[cityKey] || [55.7558, 37.6173]; // По умолчанию Москва
  };

  // URL для встроенной карты Яндекс
  const getMapUrl = (city: string, country: string): string => {
    const [lat, lon] = getCityCoordinates(city, country);
    const query = encodeURIComponent(`${city}, ${country}`);
    return `https://yandex.ru/map-widget/v1/?ll=${lon},${lat}&z=10&pt=${lon},${lat}&l=map`;
  };

  return (
    <>
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <button
            onClick={() => navigate('/catalog')}
            className="mb-6 text-secondary underline"
          >
            ← Вернуться в каталог
          </button>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <img
                src={tour.ImageUrl ?? 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800'}
                alt={tour.Title}
                className="w-full rounded-2xl object-cover"
              />
            </div>
            <div>
              <p className="text-sm uppercase text-slate-500">{tour.City}, {tour.Country}</p>
              <h1 className="mt-2 text-4xl font-bold text-primary">{tour.Title}</h1>
              
              {reviews.length > 0 && (
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        className={`h-5 w-5 ${
                          star <= Math.round(averageRating) ? 'text-yellow-400' : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-slate-600">
                    {averageRating.toFixed(1)} ({reviews.length} {reviews.length === 1 ? 'отзыв' : 'отзывов'})
                  </span>
                </div>
              )}

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-sm text-slate-500">Продолжительность</p>
                  <p className="text-lg font-semibold">{tour.DurationDays} дней</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Стоимость</p>
                  <p className="text-3xl font-bold text-secondary">
                    {tour.BasePrice.toLocaleString('ru-RU')} {tour.Currency}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelected(tour)}
                className="mt-8 w-full rounded-xl bg-secondary px-6 py-4 text-lg font-semibold text-white hover:bg-secondary/90"
              >
                Забронировать
              </button>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-primary">Описание</h2>
            <p className="mt-4 text-slate-700 whitespace-pre-line">{tour.Description}</p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-semibold text-primary mb-4">Расположение</h2>
            <div className="rounded-2xl overflow-hidden shadow-lg" style={{ height: '400px' }}>
              <iframe
                src={getMapUrl(tour.City, tour.Country)}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                style={{ border: 0 }}
                title={`Карта ${tour.City}, ${tour.Country}`}
              />
            </div>
          </div>

          <div className="mt-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-primary">
                Отзывы ({reviews.length})
              </h2>
              {token && (
                <button
                  onClick={() => setShowReviewForm(!showReviewForm)}
                  className="rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-primary"
                >
                  {showReviewForm ? 'Отменить' : 'Оставить отзыв'}
                </button>
              )}
            </div>

            {showReviewForm && (
              <div className="mb-8 rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-primary mb-4">Ваш отзыв</h3>
                <div className="space-y-4">
                  <div>
                    <p className="mb-2 text-sm text-slate-600">Оценка</p>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setReviewRating(star)}
                          className="focus:outline-none"
                        >
                          {star <= reviewRating ? (
                            <StarIcon className="h-8 w-8 text-yellow-400" />
                          ) : (
                            <StarOutlineIcon className="h-8 w-8 text-slate-300" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                  <textarea
                    placeholder="Ваш отзыв..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-3"
                    rows={4}
                  />
                  <button
                    onClick={handleSubmitReview}
                    disabled={submittingReview}
                    className="rounded-xl bg-secondary px-6 py-3 font-semibold text-white disabled:opacity-50"
                  >
                    {submittingReview ? 'Отправка...' : 'Отправить отзыв'}
                  </button>
                </div>
              </div>
            )}

            {reviews.length === 0 ? (
              <p className="text-slate-500">Отзывов пока нет. Будьте первым!</p>
            ) : (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <div key={review.ReviewId} className="rounded-2xl bg-white p-6 shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="font-semibold text-primary">
                          {review.Email || 'Анонимный пользователь'}
                        </p>
                        <p className="text-sm text-slate-500">
                          {new Date(review.CreatedAt).toLocaleDateString('ru-RU')}
                        </p>
                      </div>
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <StarIcon
                            key={star}
                            className={`h-5 w-5 ${
                              star <= review.Rating ? 'text-yellow-400' : 'text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {review.Comment && (
                      <p className="text-slate-700">{review.Comment}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <BookingModal tour={selected} onClose={() => setSelected(null)} />
    </>
  );
};

