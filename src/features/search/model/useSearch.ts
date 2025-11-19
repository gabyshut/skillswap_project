import { useState } from 'react';

export const useSearch = () => {
  const [query, setQuery] = useState('');
  const updateSearchQuery = (
    updateFilter: (key: string, value: any) => void
  ) => {
    updateFilter('searchQuery', query);
  };
  return {
    query,
    setQuery,
    updateSearchQuery,
  };
};
