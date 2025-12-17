import { useEffect, useState } from 'react';
import { Hero } from '../components/Hero';
import { fetchTours, Tour } from '../api/tours';
import { TourCard } from '../components/TourCard';
import { BookingModal } from '../components/BookingModal';
import { Link } from 'react-router-dom';

export const HomePage = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [selected, setSelected] = useState<Tour | null>(null);

  useEffect(() => {
    fetchTours({ limit: 3 }).then(setTours).catch(console.error);
  }, []);

  return (
    <>
      <Hero />
      
      {/* Секция с красивым фоном */}
      <section className="relative py-24 overflow-hidden">
        {/* Фоновое изображение с параллакс эффектом */}
        <div 
          className="absolute inset-0 opacity-10 animate-parallax"
          style={{
            backgroundImage: 'url(/images/красивые горы на море.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/95 to-white"></div>
        
        <div className="relative z-10 mx-auto max-w-6xl px-4">
          <div className="flex items-center justify-between gap-4 mb-16 animate-slide-up">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-secondary font-semibold mb-2">Популярное</p>
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient">
                Подборка недели
              </h2>
              <p className="text-slate-600 mt-4 max-w-2xl">
                Самые популярные направления, выбранные нашими путешественниками
              </p>
            </div>
            <Link 
              to="/catalog" 
              className="group hidden md:flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-secondary to-accent text-white font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Все направления
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {tours.map((tour, idx) => (
              <div 
                key={tour.TourId} 
                className="animate-scale-in"
                style={{ animationDelay: `${idx * 150}ms` }}
              >
                <TourCard tour={tour} onSelect={setSelected} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Дополнительная секция с красивым пляжем */}
      <section className="relative py-24 overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/images/красивый пляж.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-secondary/90 to-accent/85"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_70%)]"></div>
        
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center text-white">
          <div className="space-y-6 animate-slide-up">
            <p className="text-sm uppercase tracking-[0.4em] text-white/90 font-semibold">Почему мы?</p>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent">
              Путешествуйте с уверенностью
            </h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto leading-relaxed">
              Мы предлагаем лучшие цены, реальные отзывы и поддержку 24/7. 
              Ваше идеальное путешествие начинается здесь.
            </p>
            <div className="mt-12 grid md:grid-cols-3 gap-8">
              {[
                { icon: '✓', title: 'Лучшие цены', desc: 'Гарантия лучшей цены на рынке' },
                { icon: '✓', title: '24/7 Поддержка', desc: 'Всегда на связи для помощи' },
                { icon: '✓', title: 'Реальные отзывы', desc: 'Только проверенные отзывы клиентов' }
              ].map((item, idx) => (
                <div 
                  key={item.title}
                  className="glass-dark rounded-2xl p-6 border border-white/20 hover:bg-white/10 transition-all duration-300 hover:scale-105 animate-scale-in"
                  style={{ animationDelay: `${idx * 200}ms` }}
                >
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/80 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BookingModal tour={selected} onClose={() => setSelected(null)} />
    </>
  );
};

