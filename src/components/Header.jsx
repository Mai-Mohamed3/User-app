import { NavLink } from 'react-router-dom';
import '../assets/Style/Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="logo">Mai Mohamed</div>
      <nav>
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/users" className="nav-link">Users</NavLink>
        <NavLink to="/contact" className="nav-link">Contact</NavLink>
      </nav>
    </header>
  );
}
