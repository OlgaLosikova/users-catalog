import { useState, useEffect } from 'react';
import { SearchBar } from './search-bar/SearchBar';
import { UserList } from './user-list/UserList';
import { Pagination } from './pagination/Pagination';
import type { User } from './user-card/UserCard';
import { useSearch } from '../hooks/useSearch';
import useDebounce from '../hooks/useDebounce';

export const UsersCatalog = () => {
     const { query } = useSearch();
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [currentPage, setCurrentPage] = useState(0);
    const [total, setTotal] = useState(0);
    const limit = 10;
  const debouncedInput = useDebounce(query, 500);
    const fetchUsers = async () => {
        setLoading(true);
        setError(null);
        try {
            const url = `https://dummyjson.com/users?limit=${limit}&skip=${currentPage * limit}`;
            const searchUrl = `https://dummyjson.com/users/search?q=${query}&limit=${limit}&skip=${currentPage * limit}`;

            const urlToFetch =query.length>0 ? searchUrl : url;
            if (query.length > 0) {
                setCurrentPage(0); 
            }
            const res = await fetch(urlToFetch);
            const data = await res.json();
            setUsers(data.users);
            setTotal(data.total);
        } catch {
            setError('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [currentPage, debouncedInput]);

    return (
        <div>
            <SearchBar />
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <UserList users={users} />
            <Pagination
                currentPage={currentPage}
                total={total}
                limit={limit}
                onPageChange={setCurrentPage}
            />
        </div>
    );
};


