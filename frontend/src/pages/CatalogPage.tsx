import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchTours, Tour } from '../api/tours';
import { FilterBar } from '../components/FilterBar';
import { TourCard } from '../components/TourCard';
import { BookingModal } from '../components/BookingModal';

export const CatalogPage = () => {
  const [searchParams] = useSearchParams();
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<Tour | null>(null);

  // Инициализация фильтров из URL параметров
  useEffect(() => {
    const urlFilters: Record<string, string> = {};
    const search = searchParams.get('search');
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    const minDuration = searchParams.get('minDuration');
    const maxDuration = searchParams.get('maxDuration');

    if (search) urlFilters.search = search;
    if (minPrice) urlFilters.minPrice = minPrice;
    if (maxPrice) urlFilters.maxPrice = maxPrice;
    if (minDuration) urlFilters.minDuration = minDuration;
    if (maxDuration) urlFilters.maxDuration = maxDuration;

    setFilters(urlFilters);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    fetchTours(filters)
      .then(setTours)
      .finally(() => setLoading(false));
  }, [filters]);

  return (
    <section className="relative bg-gradient-to-b from-slate-50 via-white to-slate-50 py-16 min-h-screen" id="catalog">
      {/* Декоративный фон */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'url(/images/красивые горы на море.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      ></div>
      
      <div className="relative z-10 mx-auto max-w-6xl px-4">
        <div className="flex flex-col gap-4 mb-12 animate-slide-up">
          <p className="text-sm uppercase tracking-[0.4em] text-secondary font-semibold">Каталог</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
            Выберите путёвку под свой стиль отдыха
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl leading-relaxed">
            Фильтруйте по бюджету, продолжительности и направлениям. Все данные обновляются в реальном времени.
          </p>
        </div>
        <div className="mt-8 mb-12 animate-slide-up animation-delay-200">
          <FilterBar onChange={setFilters} />
        </div>
        {loading ? (
          <div className="mt-20 text-center animate-fade-in">
            <div className="inline-block h-16 w-16 animate-spin rounded-full border-4 border-solid border-secondary border-r-transparent animate-pulse-glow"></div>
            <p className="mt-6 text-slate-600 text-lg font-medium">Загрузка туров...</p>
          </div>
        ) : tours.length === 0 ? (
          <div className="mt-20 text-center animate-fade-in">
            <div className="inline-block p-8 rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-300">
              <p className="text-2xl font-bold text-slate-600 mb-2">Туры не найдены</p>
              <p className="text-slate-500">Попробуйте изменить фильтры</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tours.map((tour, idx) => (
              <div
                key={tour.TourId}
                className="animate-scale-in"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <TourCard tour={tour} onSelect={setSelected} />
              </div>
            ))}
          </div>
        )}
      </div>
      <BookingModal tour={selected} onClose={() => setSelected(null)} />
    </section>
  );
};

