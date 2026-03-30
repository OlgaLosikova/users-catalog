import { useSearch } from '../../hooks/useSearch';
import styles from './UserCard.module.css';
export type User = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    image: string;
};

export const UserCard = ({ user }: { user: User }) => {
     const { query } = useSearch();

const highlightText = (text: string, query: string) => {
  if (!query) return text;

  const parts = text.split(new RegExp(`(${query})`, 'gi'));
console.log(query, text)
  return parts.map((part, i) =>
    part.toLowerCase() === query.toLowerCase() ? (
      <span key={i} className={styles.highlight}>
        {part}
      </span>
    ) : (
      part
    )
  );
};
    return (
        <div className={styles.card} >
            <img src={user.image} alt={user.firstName} className={styles.image} />
            <h3>{highlightText(user.firstName,query)} {highlightText(user.lastName,query)}</h3>
            <p>{user.email}</p>
        </div>
    );
};