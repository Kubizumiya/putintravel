import { useState } from 'react';

interface Props {
  onChange: (filters: Record<string, string>) => void;
}

export const FilterBar = ({ onChange }: Props) => {
  const [search, setSearch] = useState('');
  const [budget, setBudget] = useState('any');

  const applyFilters = () => {
    const filters: Record<string, string> = {};
    if (search) filters.search = search;
    if (budget !== 'any') {
      const [min, max] = budget.split('-');
      if (min) filters.minPrice = min;
      if (max) filters.maxPrice = max;
    }
    onChange(filters);
  };

  return (
    <div className="rounded-3xl bg-white p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300">
      <div className="grid gap-4 md:grid-cols-[2fr,1fr,auto]">
        <input
          type="search"
          placeholder="Введите город или тур"
          className="rounded-xl border-2 border-slate-200 px-5 py-3 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 outline-none hover:border-secondary"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && applyFilters()}
        />
        <select
          className="rounded-xl border-2 border-slate-200 px-5 py-3 focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all duration-300 outline-none hover:border-secondary cursor-pointer bg-white"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
        >
          <option value="any">Любой бюджет</option>
          <option value="0-100000">до 100 000 ₽</option>
          <option value="100000-200000">100 000 — 200 000 ₽</option>
          <option value="200000-">от 200 000 ₽</option>
        </select>
        <button
          onClick={applyFilters}
          className="rounded-xl bg-gradient-to-r from-secondary via-accent to-pink-500 px-8 py-3 font-semibold text-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 relative overflow-hidden group"
        >
          <span className="relative z-10">Применить</span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-500 via-accent to-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
};

