import { UserCard, type User } from '../user-card/UserCard';
import styles from './UserList.module.css';
export const UserList = ({ users }: { users: User[] }) => {
    if (!users.length) return <p>No users found</p>;

    return (
        <div className={styles.list} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' }}>
            {users.map(user => (
                <UserCard key={user.id} user={user} />
            ))}
        </div>
    );
};