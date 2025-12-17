import { useEffect, useState } from 'react';
import { TourFinderModal } from './TourFinderModal';

export const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentImage, setCurrentImage] = useState(0);
  const [isFinderOpen, setIsFinderOpen] = useState(false);
  
  const images = [
    '/images/красивые горы на море.jpg',
    '/images/красивый пляж.jpg'
  ];

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="relative min-h-[90vh] flex items-center text-white overflow-hidden"
    >
      {/* Фоновые изображения с плавным переходом */}
      <div className="absolute inset-0">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity ease-in-out ${
              idx === currentImage ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px) scale(1.1)`,
              transition: `transform 0.3s ease-out, opacity ${idx === currentImage ? '2000ms' : '1000ms'} ease-in-out`
            }}
          />
        ))}
      </div>

      {/* Градиентные наложения */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-secondary/85 to-accent/80"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.15),transparent_70%)]"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

      {/* Плавающие декоративные элементы */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl animate-float-slow animation-delay-300"></div>
      <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl animate-float animation-delay-200"></div>

      {/* Основной контент */}
      <div className="relative z-10 mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 animate-fade-in w-full">
        <div className="space-y-6 animate-slide-in-left">
          <p className="text-sm uppercase tracking-[0.4em] text-white/90 font-semibold animate-slide-up drop-shadow-lg">
            Онлайн-сервис путёвок
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-6xl lg:text-7xl bg-gradient-to-r from-white via-white to-white/90 bg-clip-text text-transparent animate-slide-up animation-delay-100 drop-shadow-2xl">
            ПутинТревел — путешествия с гарантией лучшей цены
          </h1>
          <p className="text-lg md:text-xl text-white/95 leading-relaxed animate-slide-up animation-delay-200 drop-shadow-lg max-w-xl">
            Сравнивайте направления, бронируйте онлайн, управляйте путёвками из личного кабинета. У нас реальные отзывы
            и поддержка 24/7.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 animate-slide-up animation-delay-300">
            <button 
              onClick={() => setIsFinderOpen(true)}
              className="group relative rounded-xl bg-gradient-to-r from-accent via-pink-500 to-yellow-400 px-8 py-4 font-semibold text-white shadow-2xl hover:shadow-accent/50 transform hover:scale-105 transition-all duration-300 overflow-hidden animate-pulse-glow"
            >
              <span className="relative z-10 flex items-center">
                Подобрать путёвку
                <span className="inline-block ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 animate-shimmer"></div>
            </button>
            <a 
              href="/catalog" 
              className="group rounded-xl border-2 border-white/80 px-8 py-4 text-white backdrop-blur-md hover:bg-white/30 hover:border-white transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Смотреть все направления
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
        </div>
        
        <div className="animate-slide-in-right animation-delay-200">
          <div className="rounded-3xl glass-dark p-8 border border-white/30 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 backdrop-blur-xl">
            <p className="text-sm uppercase tracking-[0.2em] text-white/90 font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
              Топ направлений недели
            </p>
            <ul className="space-y-4">
              {[
                { city: 'Сочи', label: 'Premium Relax', price: 'от 85 000 ₽' },
                { city: 'Алтай', label: 'Discover', price: 'от 92 000 ₽' },
                { city: 'Дубай', label: 'Luxury Escape', price: 'от 210 000 ₽' }
              ].map((item, idx) => (
                <li 
                  key={item.city} 
                  className="flex items-center justify-between rounded-xl glass px-5 py-4 border border-white/30 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:translate-x-2 cursor-pointer group animate-scale-in"
                  style={{ animationDelay: `${(idx + 1) * 150}ms` }}
                >
                  <div>
                    <p className="text-lg font-bold group-hover:text-accent transition-colors">{item.city}</p>
                    <p className="text-white/80 text-sm">{item.label}</p>
                  </div>
                  <span className="font-bold text-yellow-400 text-lg group-hover:scale-110 transition-transform">
                    {item.price}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Индикатор смены изображений */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-2">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentImage(idx)}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx === currentImage 
                ? 'w-8 bg-white' 
                : 'w-2 bg-white/50 hover:bg-white/75'
            }`}
          />
        ))}
      </div>

      {/* Прокрутка вниз индикатор */}
      <div className="absolute bottom-8 right-8 z-20 animate-float">
        <div className="flex flex-col items-center gap-2 text-white/80">
          <span className="text-xs uppercase tracking-wider">Прокрутите</span>
          <div className="w-6 h-10 border-2 border-white/60 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-white/60 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Модальное окно подбора тура */}
      <TourFinderModal isOpen={isFinderOpen} onClose={() => setIsFinderOpen(false)} />
    </section>
  );
};

