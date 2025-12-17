import { Tour } from '../api/tours';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';

interface Props {
  tour: Tour;
  onSelect?: (tour: Tour) => void;
}

export const TourCard = ({ tour, onSelect }: Props) => {
  const navigate = useNavigate();

  const handleCardClick = (e: React.MouseEvent) => {
    // Если клик по кнопке "Забронировать", не переходим на страницу тура
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    navigate(`/tours/${tour.TourId}`);
  };

  const handleBookClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect?.(tour);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group flex flex-col rounded-3xl bg-white shadow-xl cursor-pointer hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden border border-slate-200 hover:border-accent/30"
    >
      <div className="relative overflow-hidden h-64">
        <img
          src={tour.ImageUrl ?? 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800'}
          alt={tour.Title}
          className="h-full w-full object-cover group-hover:scale-125 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-primary shadow-lg">
            Подробнее →
          </div>
        </div>
        {/* Блестящий эффект при наведении */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute inset-0 animate-shimmer"></div>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-6 bg-gradient-to-b from-white to-slate-50/50">
        <div>
          <p className="text-xs uppercase text-slate-500 font-semibold tracking-wider mb-2">{tour.City}, {tour.Country}</p>
          <h3 className="text-xl font-bold text-primary mt-2 group-hover:text-secondary transition-colors duration-300 group-hover:translate-x-1 inline-block">
            {tour.Title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors">
            {tour.Description}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-200 group-hover:border-accent/30 transition-colors">
          <div className="transform group-hover:scale-105 transition-transform duration-300">
            <p className="text-xs uppercase text-slate-500 font-semibold mb-1">Стоимость</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-secondary via-accent to-yellow-400 bg-clip-text text-transparent animate-gradient">
              {tour.BasePrice.toLocaleString('ru-RU')} {tour.Currency}
            </p>
          </div>
          <button
            onClick={handleBookClick}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent via-pink-500 to-yellow-400 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 relative overflow-hidden group/btn"
          >
            <span className="relative z-10 flex items-center">
              <ShoppingCartIcon className="h-5 w-5 mr-1 group-hover/btn:rotate-12 transition-transform" />
              Забронировать
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-accent to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

