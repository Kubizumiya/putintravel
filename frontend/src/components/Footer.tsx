import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="relative bg-gradient-to-br from-primary via-secondary to-accent py-16 text-white mt-20 overflow-hidden">
    {/* Декоративные элементы */}
    <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl animate-float"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float-slow"></div>
    
    <div className="relative z-10 mx-auto max-w-6xl px-4">
      <div className="grid gap-8 md:grid-cols-3 mb-12">
        <div className="animate-slide-up">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <img 
              src="/images/путин лого.png" 
              alt="ПутинТревел" 
              className="h-10 w-10 rounded-full object-cover border-2 border-white shadow-lg hover:scale-110 transition-transform duration-300" 
            />
            <span className="bg-gradient-to-r from-white to-yellow-200 bg-clip-text text-transparent">
              ПутинТревел
            </span>
          </h3>
          <p className="text-white/90 text-sm leading-relaxed">
            Ваш надёжный партнёр в мире путешествий. Лучшие цены, качественный сервис и незабываемые впечатления.
          </p>
        </div>
        <div className="animate-slide-up animation-delay-200">
          <h4 className="font-bold mb-6 text-lg">Быстрые ссылки</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">
                Главная
              </Link>
            </li>
            <li>
              <Link to="/catalog" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">
                Каталог
              </Link>
            </li>
            <li>
              <Link to="/dashboard" className="text-white/80 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block">
                Личный кабинет
              </Link>
            </li>
          </ul>
        </div>
        <div className="animate-slide-up animation-delay-300">
          <h4 className="font-bold mb-6 text-lg">Контакты</h4>
          <ul className="space-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2 hover:text-white transition-colors">
              <span className="text-yellow-400">✉</span>
              <a href="mailto:info@putintravel.ru" className="hover:underline">info@putintravel.ru</a>
            </li>
            <li className="flex items-center gap-2 hover:text-white transition-colors">
              <span className="text-yellow-400">📞</span>
              <a href="tel:+78001234567" className="hover:underline">+7 (800) 123-45-67</a>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-yellow-400">✓</span>
              <span>Поддержка 24/7</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/20 pt-8 text-center">
        <p className="text-sm text-white/70">
          © {new Date().getFullYear()} ПутинТревел. Разработчики: Жуков А.Р. и Харинов М.А.
        </p>
      </div>
    </div>
  </footer>
);

