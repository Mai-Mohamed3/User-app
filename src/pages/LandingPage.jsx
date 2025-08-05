import { Link } from 'react-router-dom';
import '../assets/Style/LandingPage.css';

export default function LandingPage() {
  return (
    <section className="landing">
      <h1>Welcome to the Users Info Portal</h1>
      <p>This website helps you explore detailed information about users fetched from an online API.</p>
      <Link to="/users" className="landing-btn">Go to Users</Link>

      <div className="image-box">
        <img src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg" alt="team" />
      </div>

      <div className="extra-content">
        <h2>Why This App?</h2>
        <ul>
          <li>Explore user details from an API.</li>
          <li>Learn React routing and components.</li>
          <li>Stylish UI with responsive design.</li>
        </ul>
      </div>
    </section>
  );
}
