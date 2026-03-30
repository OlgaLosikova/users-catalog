import { useContext } from 'react';
import { SearchContext } from '../components/search-context/SearchContext';

export const useSearch = () => useContext(SearchContext);