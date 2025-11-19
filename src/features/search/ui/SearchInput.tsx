import { SearchInput } from '../../../shared/ui/search/search-input';
import { useSearch } from '../model/useSearch';

interface InputSearchProps {
  onSearchChange: (query: string) => void;
}

export const InputSearch = ({ onSearchChange }: InputSearchProps) => {
 
  const { query, setQuery } = useSearch();

  const handleChange = (newQuery: string) => {
    setQuery(newQuery); 
    onSearchChange(newQuery); 
  };

  return (
    <div>
      <SearchInput 
        value={query} 
        onChange={handleChange} 
      />
    </div>
  );
};