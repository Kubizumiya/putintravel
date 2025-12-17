import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MagnifyingGlassIcon, XMarkIcon, ClockIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { fetchTours } from '../api/tours';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const TourFinderModal = ({ isOpen, onClose }: Props) => {
  const [search, setSearch] = useState('');
  const [budget, setBudget] = useState('any');
  const [duration, setDuration] = useState('any');
  const [toursCount, setToursCount] = useState<number | null>(null);
  const [isLoadingCount, setIsLoadingCount] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const navigate = useNavigate();

  // Загрузка последних поисков из localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch (e) {
        // Игнорируем ошибки парсинга
      }
    }
  }, []);

  // Подсчет туров при изменении фильтров
  useEffect(() => {
    if (!isOpen) return;
    
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (budget !== 'any') {
      const [min, max] = budget.split('-');
      if (min) params.set('minPrice', min);
      if (max) params.set('maxPrice', max);
    }
    if (duration !== 'any') {
      const [min, max] = duration.split('-');
      if (min) params.set('minDuration', min);
      if (max) params.set('maxDuration', max);
    }

    if (params.toString()) {
      setIsLoadingCount(true);
      fetchTours(Object.fromEntries(params))
        .then((tours) => {
          setToursCount(tours.length);
        })
        .catch(() => {
          setToursCount(null);
        })
        .finally(() => {
          setIsLoadingCount(false);
        });
    } else {
      setToursCount(null);
    }
  }, [search, budget, duration, isOpen]);

  const handleFind = () => {
    const params = new URLSearchParams();
    if (search) {
      params.set('search', search);
      // Сохраняем поиск в историю
      const updated = [search, ...recentSearches.filter(s => s !== search)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
    if (budget !== 'any') {
      const [min, max] = budget.split('-');
      if (min) params.set('minPrice', min);
      if (max) params.set('maxPrice', max);
    }
    if (duration !== 'any') {
      const [min, max] = duration.split('-');
      if (min) params.set('minDuration', min);
      if (max) params.set('maxDuration', max);
    }
    
    navigate(`/catalog?${params.toString()}`);
    onClose();
    
    // Плавная прокрутка к каталогу после небольшой задержки
    setTimeout(() => {
      const catalogSection = document.getElementById('catalog');
      if (catalogSection) {
        catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 100);
  };

  const handleQuickSearch = (city: string) => {
    setSearch(city);
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95 translate-y-4"
              enterTo="opacity-100 scale-100 translate-y-0"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100 translate-y-0"
              leaveTo="opacity-0 scale-95 translate-y-4"
            >
              <Dialog.Panel className="w-full max-w-2xl rounded-3xl bg-white p-8 shadow-2xl transform transition-all">
                <div className="flex items-center justify-between mb-6">
                  <Dialog.Title className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                    Подобрать путёвку
                  </Dialog.Title>
                  <button
                    onClick={onClose}
                    className="rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>
                
                <p className="text-slate-600 mb-8">
                  Укажите ваши предпочтения, и мы найдем идеальные туры для вас
                </p>

                <div className="space-y-6">
                  {/* Поиск направления */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Направление или город
                    </label>
                    <div className="relative">
                      <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Например: Сочи, Алтай, Дубай..."
                        className="w-full rounded-xl border-2 border-slate-200 px-12 py-4 text-lg focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 outline-none hover:border-secondary"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleFind()}
                        autoFocus
                      />
                    </div>
                  </div>

                  {/* Последние поиски */}
                  {recentSearches.length > 0 && (
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">
                        Недавние поиски
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {recentSearches.map((recent) => (
                          <button
                            key={recent}
                            onClick={() => handleQuickSearch(recent)}
                            className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-accent hover:bg-accent/10 text-slate-600 hover:text-accent text-sm font-medium transition-all duration-300 hover:scale-105"
                          >
                            {recent}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Бюджет */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Бюджет
                    </label>
                    <select
                      className="w-full rounded-xl border-2 border-slate-200 px-5 py-4 text-lg focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 outline-none hover:border-secondary cursor-pointer bg-white"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                    >
                      <option value="any">Любой бюджет</option>
                      <option value="0-100000">до 100 000 ₽</option>
                      <option value="100000-200000">100 000 — 200 000 ₽</option>
                      <option value="200000-300000">200 000 — 300 000 ₽</option>
                      <option value="300000-">от 300 000 ₽</option>
                    </select>
                    </div>

                    {/* Продолжительность */}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                        <ClockIcon className="h-4 w-4" />
                        Продолжительность
                      </label>
                      <select
                        className="w-full rounded-xl border-2 border-slate-200 px-5 py-4 text-lg focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 outline-none hover:border-secondary cursor-pointer bg-white"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                      >
                        <option value="any">Любая</option>
                        <option value="1-3">1-3 дня</option>
                        <option value="4-7">4-7 дней</option>
                        <option value="8-14">8-14 дней</option>
                        <option value="15-">от 15 дней</option>
                      </select>
                    </div>
                  </div>

                  {/* Популярные направления */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                      <SparklesIcon className="h-4 w-4" />
                      Популярные направления
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {['Сочи', 'Алтай', 'Дубай', 'Байкал', 'Казань', 'Крым', 'Краснодар'].map((city) => (
                        <button
                          key={city}
                          onClick={() => handleQuickSearch(city)}
                          className="px-4 py-2 rounded-xl border-2 border-slate-200 hover:border-accent hover:bg-accent/10 text-slate-700 hover:text-accent font-medium transition-all duration-300 hover:scale-105"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Информация о количестве туров */}
                  {toursCount !== null && (
                    <div className="rounded-xl bg-gradient-to-r from-accent/10 via-pink-500/10 to-yellow-400/10 border-2 border-accent/20 p-4">
                      {isLoadingCount ? (
                        <div className="flex items-center gap-3">
                          <div className="h-5 w-5 animate-spin rounded-full border-2 border-accent border-t-transparent"></div>
                          <span className="text-slate-700 font-medium">Подсчет туров...</span>
                        </div>
                      ) : toursCount > 0 ? (
                        <div className="flex items-center gap-2">
                          <SparklesIcon className="h-5 w-5 text-accent" />
                          <span className="text-slate-700 font-semibold">
                            Найдено туров: <span className="text-accent text-xl">{toursCount}</span>
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <XMarkIcon className="h-5 w-5 text-slate-400" />
                          <span className="text-slate-600">Туры не найдены. Попробуйте изменить фильтры.</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-8 flex gap-4">
                  <button
                    onClick={onClose}
                    className="flex-1 rounded-xl border-2 border-slate-200 px-6 py-4 font-semibold text-slate-700 hover:bg-slate-50 transition-all duration-300"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={handleFind}
                    disabled={isLoadingCount}
                    className="flex-1 rounded-xl bg-gradient-to-r from-accent via-pink-500 to-yellow-400 px-6 py-4 font-semibold text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <MagnifyingGlassIcon className="h-5 w-5" />
                      {isLoadingCount ? 'Поиск...' : toursCount !== null && toursCount > 0 ? `Найти ${toursCount} ${toursCount === 1 ? 'тур' : toursCount < 5 ? 'тура' : 'туров'}` : 'Найти туры'}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-accent to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

