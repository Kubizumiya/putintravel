import { FormEvent, useState } from 'react';
import { useAuthStore } from '../context/authStore';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordInput } from '../components/PasswordInput';

export const RegisterPage = () => {
  const { register, loading, error } = useAuthStore();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    // Валидация
    if (formData.password.length < 6) {
      setValidationError('Пароль должен содержать минимум 6 символов');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setValidationError('Пароли не совпадают');
      return;
    }

    const success = await register(formData.email, formData.password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-primary">Регистрация</h1>
        <p className="mt-2 text-slate-500">Создайте аккаунт, чтобы начать бронировать путёвки.</p>
        
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="your@email.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-3 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          
          <PasswordInput
            id="password"
            label="Пароль"
            placeholder="Минимум 6 символов"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            minLength={6}
          />

          <PasswordInput
            id="confirmPassword"
            label="Повторите пароль"
            placeholder="Введите пароль ещё раз"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            required
            minLength={6}
          />
          
          {(error || validationError) && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3">
              <p className="text-sm text-red-600">{error || validationError}</p>
            </div>
          )}
          
          <button
            type="submit"
            className="w-full rounded-xl bg-secondary px-6 py-3 font-semibold text-white hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={loading}
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>
          
          <div className="text-center text-sm text-slate-600">
            Уже есть аккаунт?{' '}
            <Link to="/login" className="text-secondary font-semibold hover:underline">
              Войти
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

