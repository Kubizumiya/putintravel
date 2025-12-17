import { useEffect, useState } from 'react';
import { useAuthStore } from '../context/authStore';
import { fetchMyOrders } from '../api/orders';
import { useNavigate } from 'react-router-dom';

export const DashboardPage = () => {
  const { token, role, logout, bootstrap } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchMyOrders().then(setOrders).catch(console.error);
  }, [token, navigate]);

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-5xl space-y-8 px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase text-secondary">Личный кабинет</p>
            <h1 className="text-4xl font-bold text-primary">Добро пожаловать!</h1>
            <p className="text-slate-500">Ваша роль: {role ?? 'customer'}</p>
          </div>
          <button onClick={logout} className="rounded-xl border border-slate-300 px-4 py-2">
            Выйти
          </button>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-primary">История заказов</h2>
          {orders.length === 0 ? (
            <p className="mt-4 text-slate-500">Заказов пока нет.</p>
          ) : (
            <div className="mt-6 divide-y divide-slate-100">
              {orders.map((order) => (
                <div key={order.OrderId} className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-semibold text-primary">Заказ {order.OrderId.slice(0, 8)}</p>
                    <p className="text-sm text-slate-500">Статус: {order.Status}</p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Сумма</p>
                    <p className="text-lg font-bold text-secondary">
                      {Number(order.TotalAmount).toLocaleString('ru-RU')} ₽
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

