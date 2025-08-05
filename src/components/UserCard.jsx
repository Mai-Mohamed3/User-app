import { Link } from 'react-router-dom';
import '../assets/Style/UserCard.css';

export default function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={user.image} alt={user.firstName} />
      <h3>{user.firstName} {user.lastName}</h3>
      <p>{user.company.title}</p>
      <Link to={`/users/${user.id}`} className="info-link">More Info</Link>
    </div>
  );
}
