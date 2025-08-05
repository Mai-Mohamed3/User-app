import { useEffect, useState } from 'react';
import UserCard from '../components/UserCard';
import '../assets/Style/UsersPage.css';

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://dummyjson.com/users')
      .then(res => res.json())
      .then(data => setUsers(data.users))
      .catch(err => console.error(err));
  }, []);

  return (
    <section className="users-page">
      <h1 className="title">Users List</h1>
      <div className="users-grid">
        {users.map(user => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </section>
  );
}
