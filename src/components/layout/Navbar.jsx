import { NavLink } from 'react-router-dom';
import useTripStore from '../../store/tripStore';
import './Navbar.css';

export default function Navbar() {
  const trips = useTripStore(s => s.trips);

  return (
    <header className="navbar" id="main-navbar">
      <div className="navbar-left">
        <div className="navbar-mobile-logo">
          <span>✈️</span>
          <span className="navbar-mobile-title">Voyager</span>
        </div>
      </div>

      <div className="navbar-center">
        <div className="navbar-search">
          <span className="navbar-search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search destinations, activities..."
            className="navbar-search-input"
            id="global-search-input"
          />
        </div>
      </div>

      <div className="navbar-right">
        <div className="navbar-stat">
          <span className="navbar-stat-value">{trips.length}</span>
          <span className="navbar-stat-label">Trips</span>
        </div>
        <nav className="navbar-mobile-nav">
          <NavLink to="/" className="navbar-mobile-link">🏠</NavLink>
          <NavLink to="/new-trip" className="navbar-mobile-link">✈️</NavLink>
          <NavLink to="/explore" className="navbar-mobile-link">🌍</NavLink>
        </nav>
        <div className="navbar-avatar" id="user-avatar">
          <span>🧳</span>
        </div>
      </div>
    </header>
  );
}
