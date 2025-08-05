import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../assets/Style/UserDetail.css';

export default function UserDetail() {
  const { id } = useParams();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <section className="user-detail">
      <h1>{user.firstName} {user.lastName}</h1>
      <div className="detail-card">
        <img src={user.image} alt={user.firstName} />
        <div className="info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Age:</strong> {user.age}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
          <p><strong>Address:</strong> {user.address.address}, {user.address.city}</p>
          <p><strong>Company:</strong> {user.company.name} - {user.company.department}</p>
          <p><strong>Bio:</strong> {user.company.title} at {user.company.name} with {user.height}cm height and {user.weight}kg weight.</p>
        </div>
      </div>
      <Link to="/users" className="back-btn">← Back to Users</Link>
    </section>
  );
}
