import { NavLink, useLocation } from 'react-router-dom';
import './Sidebar.css';

const navItems = [
  { path: '/', label: 'Dashboard', emoji: '🏠' },
  { path: '/new-trip', label: 'Plan a Trip', emoji: '✈️' },
  { path: '/explore', label: 'Explore', emoji: '🌍' },
];

export default function Sidebar() {
  const location = useLocation();
  const isTripDetail = location.pathname.startsWith('/trip/');

  return (
    <aside className="sidebar" id="main-sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">✈️</span>
        <span className="sidebar-logo-text">Voyager</span>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-label">Navigation</div>
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `sidebar-link ${isActive && !isTripDetail ? 'active' : ''}`
            }
            id={`nav-${item.label.toLowerCase().replace(/\s/g, '-')}`}
          >
            <span className="sidebar-link-emoji">{item.emoji}</span>
            <span className="sidebar-link-label">{item.label}</span>
          </NavLink>
        ))}
        {isTripDetail && (
          <div className="sidebar-link active">
            <span className="sidebar-link-emoji">📋</span>
            <span className="sidebar-link-label">Trip Details</span>
          </div>
        )}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-card">
          <div className="sidebar-footer-emoji">🚀</div>
          <p className="sidebar-footer-text">Plan your next adventure today!</p>
          <NavLink to="/new-trip" className="btn btn-primary btn-sm" style={{ width: '100%' }}>
            Start Planning
          </NavLink>
        </div>
      </div>
    </aside>
  );
}
