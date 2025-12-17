import { Link, NavLink } from 'react-router-dom';
import { useAuthStore } from '../context/authStore';
import { Fragment, useState, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, UserCircleIcon } from '@heroicons/react/24/outline';
import { getProfile } from '../api/auth';

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/dashboard', label: 'Личный кабинет' }
];

export const NavBar = () => {
  const { token, role, email, logout, bootstrap } = useAuthStore();
  const [open, setOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(email);

  useEffect(() => {
    if (token && !userEmail) {
      bootstrap().then(() => {
        getProfile().then((profile) => setUserEmail(profile.email)).catch(console.error);
      });
    } else if (!token) {
      setUserEmail(null);
    } else {
      setUserEmail(email);
    }
  }, [token, email, bootstrap]);

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-md sticky top-0 z-50 border-b border-slate-200">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img 
            src="/images/путин лого.png" 
            alt="ПутинТревел" 
            className="h-12 w-12 rounded-full object-cover border-2 border-primary shadow-lg hover:shadow-xl transition-shadow" 
          />
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            ПутинТревел
          </span>
        </Link>
        <nav className="hidden gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `font-medium transition-colors relative ${
                  isActive 
                    ? 'text-accent after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:rounded-full' 
                    : 'text-slate-600 hover:text-accent'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          {role === 'admin' && (
            <NavLink 
              to="/admin" 
              className={({ isActive }) => 
                `font-medium transition-colors relative ${
                  isActive 
                    ? 'text-accent after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:rounded-full' 
                    : 'text-slate-600 hover:text-accent'
                }`
              }
            >
              Админ
            </NavLink>
          )}
        </nav>
        <div className="hidden gap-3 md:flex items-center">
          {token && userEmail && (
            <div className="flex items-center gap-2 mr-4 px-3 py-2 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20">
              <UserCircleIcon className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-slate-700">{userEmail}</span>
            </div>
          )}
          {token ? (
            <button
              onClick={logout}
              className="rounded-lg bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 text-sm font-semibold text-white hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg"
            >
              Выйти
            </button>
          ) : (
            <>
              <Link 
                to="/login" 
                className="rounded-lg border-2 border-secondary px-4 py-2 text-secondary hover:bg-secondary hover:text-white transition-all font-medium"
              >
                Войти
              </Link>
              <Link 
                to="/register" 
                className="rounded-lg bg-gradient-to-r from-secondary to-accent px-4 py-2 text-sm font-semibold text-white hover:shadow-lg transition-all shadow-md"
              >
                Регистрация
              </Link>
            </>
          )}
        </div>
        <button className="md:hidden" onClick={() => setOpen(true)}>
          <Bars3Icon className="h-6 w-6 text-primary" />
        </button>
      </div>
      <Transition show={open} as={Fragment}>
        <Dialog as="div" className="relative z-50 md:hidden" onClose={setOpen}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-150"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/30" />
          </Transition.Child>
          <div className="fixed inset-0 flex justify-end">
            <Transition.Child
              as={Fragment}
              enter="transform transition ease-out duration-200"
              enterFrom="translate-x-full"
              enterTo="translate-x-0"
              leave="transform transition ease-in duration-150"
              leaveFrom="translate-x-0"
              leaveTo="translate-x-full"
            >
              <Dialog.Panel className="w-64 bg-white p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xl font-bold text-primary">Меню</p>
                  <button onClick={() => setOpen(false)}>
                    <XMarkIcon className="h-6 w-6 text-primary" />
                  </button>
                </div>
                <div className="mt-6 flex flex-col gap-4">
                  {token && userEmail && (
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 mb-2">
                      <UserCircleIcon className="h-5 w-5 text-primary" />
                      <span className="text-sm font-medium text-slate-700">{userEmail}</span>
                    </div>
                  )}
                  {navItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="text-lg text-slate-600 hover:text-accent transition-colors"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                  {role === 'admin' && (
                    <NavLink to="/admin" onClick={() => setOpen(false)} className="text-lg text-slate-600 hover:text-accent transition-colors">
                      Админ
                    </NavLink>
                  )}
                  {token ? (
                    <button
                      onClick={() => {
                        logout();
                        setOpen(false);
                      }}
                      className="rounded-lg bg-gradient-to-r from-red-500 to-red-600 px-4 py-2 text-white font-semibold hover:from-red-600 hover:to-red-700 transition-all"
                    >
                      Выйти
                    </button>
                  ) : (
                    <>
                      <Link to="/login" onClick={() => setOpen(false)} className="rounded-lg border-2 border-secondary px-4 py-2 text-center text-secondary hover:bg-secondary hover:text-white transition-all">
                        Войти
                      </Link>
                      <Link to="/register" onClick={() => setOpen(false)} className="rounded-lg bg-gradient-to-r from-secondary to-accent px-4 py-2 text-center text-white font-semibold hover:shadow-lg transition-all">
                        Регистрация
                      </Link>
                    </>
                  )}
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </header>
  );
};

