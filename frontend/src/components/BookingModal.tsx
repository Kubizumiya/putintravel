import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState, useEffect } from 'react';
import { Tour } from '../api/tours';
import { createOrder } from '../api/orders';
import { useAuthStore } from '../context/authStore';
import { getProfile } from '../api/auth';

interface Props {
  tour: Tour | null;
  onClose: () => void;
}

export const BookingModal = ({ tour, onClose }: Props) => {
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { token } = useAuthStore();

  useEffect(() => {
    // Автозаполнение для авторизованных пользователей
    if (token) {
      getProfile()
        .then((profile) => {
          setContactEmail(profile.email || '');
          // Можно добавить получение телефона из профиля, если есть
        })
        .catch(console.error);
    }
  }, [token]);

  if (!tour) return null;

  const submit = async () => {
    if (!token) {
      alert('Войдите в аккаунт для бронирования');
      return;
    }
    if (!contactEmail || !contactPhone) {
      alert('Заполните все поля');
      return;
    }
    setLoading(true);
    try {
      await createOrder({
        contactEmail,
        contactPhone,
        items: [{ tourId: tour.TourId, quantity: 1, unitPrice: tour.BasePrice }]
      });
      setSuccess(true);
    } catch (error: any) {
      alert(error?.response?.data?.message ?? 'Ошибка бронирования');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Transition appear show as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-200"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-150"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/40" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-200"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                <Dialog.Title className="text-xl font-semibold text-primary">
                  Бронирование: {tour.Title}
                </Dialog.Title>
                <p className="mt-2 text-sm text-slate-500">
                  Стоимость: {tour.BasePrice.toLocaleString('ru-RU')} {tour.Currency}
                </p>
                {success ? (
                  <div className="mt-6 rounded-xl bg-green-50 p-4 text-green-700">
                    Заявка отправлена! Менеджер свяжется с вами.
                  </div>
                ) : (
                  <div className="mt-6 space-y-4">
                    <input
                      type="email"
                      placeholder="Ваш email"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                    />
                    <input
                      type="tel"
                      placeholder="Телефон"
                      className="w-full rounded-xl border border-slate-200 px-4 py-3"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                    />
                  </div>
                )}
                <div className="mt-6 flex justify-end gap-3">
                  <button className="rounded-xl border border-slate-200 px-4 py-2" onClick={onClose}>
                    Закрыть
                  </button>
                  {!success && (
                    <button
                      onClick={submit}
                      className="rounded-xl bg-secondary px-6 py-2 font-semibold text-white disabled:opacity-50"
                      disabled={loading}
                    >
                      {loading ? 'Отправка...' : 'Отправить заявку'}
                    </button>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

