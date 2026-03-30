import { useRef } from 'react';
import styles from './SearchBar.module.css';
import { useSearch } from '../../hooks/useSearch';

export const SearchBar = () => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const { query, setQuery } = useSearch();


  return (
    <div className={styles.searchBar}>
      <input
        className={styles.input}
        ref={inputRef}
        type="text"
        placeholder="Search by name..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      {query.length > 0 && <span onClick={() => { setQuery(''); inputRef.current?.focus(); }} className={styles.cross}>✕</span>}
    </div>
  );
};


