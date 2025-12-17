import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api/client';

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    setError(null);

    try {
      const response = await api.post('/auth/forgot-password', { email });
      // В демо-версии показываем ссылку напрямую (в продакшене этого не должно быть!)
      if (response.data.resetLink) {
        setMessage(`Ссылка для сброса пароля: ${window.location.origin}${response.data.resetLink}`);
      } else {
        setMessage('Инструкции по восстановлению пароля отправлены на ваш email.');
      }
    } catch (err: any) {
      setError(err?.response?.data?.message ?? 'Ошибка при отправке запроса. Попробуйте позже.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-primary">Восстановление пароля</h1>
        <p className="mt-2 text-slate-500">
          Введите email, указанный при регистрации. Мы отправим вам инструкции по восстановлению пароля.
        </p>
        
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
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
            {loading ? 'Отправка...' : 'Отправить'}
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

