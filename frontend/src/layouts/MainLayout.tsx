import { PropsWithChildren } from 'react';
import { NavBar } from '../components/NavBar';
import { Footer } from '../components/Footer';

export const MainLayout = ({ children }: PropsWithChildren) => (
  <div className="flex min-h-screen flex-col bg-slate-50">
    <NavBar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

