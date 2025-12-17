import { FormEvent, useState } from 'react';
import { useAuthStore } from '../context/authStore';
import { Link, useNavigate } from 'react-router-dom';
import { PasswordInput } from '../components/PasswordInput';

export const LoginPage = () => {
  const { login, loading, error } = useAuthStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-primary">Вход</h1>
        <p className="mt-2 text-slate-500">Войдите в свой аккаунт, чтобы управлять путёвками.</p>
        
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
          
          <PasswordInput
            id="password"
            label="Пароль"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}
          
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-secondary hover:underline">
              Забыли пароль?
            </Link>
          </div>
          
          <button
            type="submit"
            className="w-full rounded-xl bg-secondary px-6 py-3 font-semibold text-white hover:bg-secondary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            disabled={loading}
          >
            {loading ? 'Вход...' : 'Войти'}
          </button>
          
          <div className="text-center text-sm text-slate-600">
            Нет аккаунта?{' '}
            <Link to="/register" className="text-secondary font-semibold hover:underline">
              Зарегистрироваться
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

