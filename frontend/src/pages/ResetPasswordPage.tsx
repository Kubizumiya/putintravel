import { FormEvent, useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../api/client';
import { PasswordInput } from '../components/PasswordInput';

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');
  
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setError('Неверная или отсутствующая ссылка для сброса пароля.');
    }
  }, [token]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    if (formData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов');
      setLoading(false);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Пароли не совпадают');
      setLoading(false);
      return;
    }

    try {
      const email = searchParams.get('email');
      if (!email) {
        setError('Email не указан в ссылке');
        setLoading(false);
        return;
      }
      
      await api.post('/auth/reset-password', {
        token,
        email,
        password: formData.password
      });
      setMessage('Пароль успешно изменён! Вы будете перенаправлены на страницу входа.');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Ошибка при сбросе пароля. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  if (!token) {
    return (
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
          <h1 className="text-3xl font-bold text-primary">Ошибка</h1>
          <p className="mt-2 text-red-600">{error}</p>
          <Link to="/forgot-password" className="mt-4 inline-block text-secondary hover:underline">
            Запросить новую ссылку
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-primary">Сброс пароля</h1>
        <p className="mt-2 text-slate-500">Введите новый пароль для вашего аккаунта.</p>
        
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <PasswordInput
            id="password"
            label="Новый пароль"
            placeholder="Минимум 6 символов"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
            minLength={6}
          />

          <PasswordInput
            id="confirmPassword"
            label="Повторите новый пароль"
            placeholder="Введите пароль ещё раз"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
            required
            minLength={6}
          />
          
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {message && (
            <div className="rounded-lg bg-green-50 border border-green-200 p-3">
              <p className="text-sm text-green-600">{message}</p>
            </div>
          )}
          
          <button
            type="submit"
            className="w-full rounded-xl bg-secondary px-6 py-3 font-semibold text-white hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={loading}
          >
            {loading ? 'Изменение...' : 'Изменить пароль'}
          </button>
          
          <div className="text-center text-sm text-slate-600">
            <Link to="/login" className="text-secondary font-semibold hover:underline">
              ← Вернуться к входу
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

