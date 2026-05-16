import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <Link to="/" className="navbar__logo">
          YumBurger
        </Link>
      </div>
      <div className="navbar__links">
        <Link to="/menu" className="navbar__link">
          Menu
        </Link>
        <Link to="/signup" className="navbar__link">
          Sign Up
        </Link>
        <Link to="/signin" className="navbar__link">
          Sign In
        </Link>
      </div>
    </nav>
  );
}
