import clsx from 'clsx';
import { Search } from 'lucide-react';
import React from 'react';

interface SearchInputProps {
  className?: string;
  query: string;
  setQuery: (query: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ className, query, setQuery }) => {
  return (
    <div className={clsx("flex items-center gap-4 rounded-kiosk border border-divider px-6 py-4", className)}>
        <Search size={28} className="shrink-0 text-text-body" strokeWidth={1.8} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по отделу..."
          className="min-h-0 flex-1 bg-transparent text-[24px] text-primary outline-none placeholder:text-text-body/50"
        />
      </div>
  );
};

export { SearchInput };