import { useNavigate } from 'react-router-dom';
import useTripStore from '../store/tripStore';
import { destinations } from '../data/destinations';
import { formatDate, getDaysUntil, formatCurrency } from '../utils/helpers';
import './Dashboard.css';

export default function Dashboard() {
  const trips = useTripStore(s => s.trips);
  const setActiveTrip = useTripStore(s => s.setActiveTrip);
  const navigate = useNavigate();

  const trending = destinations.filter(d => d.rating >= 4.8).slice(0, 6);

  const stats = [
    { emoji: '🌍', value: trips.length, label: 'Trips Planned' },
    { emoji: '📍', value: new Set(trips.map(t => t.destinationId)).size, label: 'Destinations' },
    { emoji: '📅', value: trips.reduce((s, t) => s + t.days, 0), label: 'Days of Adventure' },
    { emoji: '🎯', value: trips.reduce((s, t) => s + t.itinerary.reduce((a, d) => a + d.activities.length, 0), 0), label: 'Activities' },
  ];

  const handleTripClick = (trip) => {
    setActiveTrip(trip.id);
    navigate(`/trip/${trip.id}`);
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="dashboard-hero animate-fade-in-up">
        <div className="dashboard-hero-content">
          <h1 className="dashboard-hero-title">
            Where will your next
            <span className="gradient-text"> adventure </span>
            take you?
          </h1>
          <p className="dashboard-hero-subtitle">
            Plan, customize, and experience your dream trips with intelligent itinerary generation.
          </p>
          <div className="dashboard-hero-actions">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/new-trip')} id="hero-plan-trip-btn">
              ✈️ Plan a Trip
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/explore')} id="hero-explore-btn">
              🌍 Explore Destinations
            </button>
          </div>
        </div>
        <div className="dashboard-hero-visual">
          <div className="hero-globe">🌏</div>
        </div>
      </section>

      {/* Stats */}
      <section className="dashboard-stats animate-fade-in-up delay-1">
        {stats.map((stat, i) => (
          <div className="stat-card glass-card" key={i}>
            <span className="stat-emoji">{stat.emoji}</span>
            <span className="stat-value">{stat.value}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* Active Trips */}
      {trips.length > 0 && (
        <section className="dashboard-section animate-fade-in-up delay-2">
          <div className="section-header">
            <h2>Your Trips</h2>
            <span className="tag tag-cyan">{trips.length} planned</span>
          </div>
          <div className="trips-grid">
            {trips.map(trip => {
              const daysUntil = getDaysUntil(trip.startDate);
              return (
                <div
                  className="trip-card glass-card"
                  key={trip.id}
                  onClick={() => handleTripClick(trip)}
                  id={`trip-card-${trip.id}`}
                >
                  <div className="trip-card-image" style={{
                    backgroundImage: `url(${trip.destination.image})`,
                  }}>
                    <div className="trip-card-overlay">
                      <span className="trip-card-emoji">{trip.destination.emoji}</span>
                    </div>
                    {daysUntil > 0 && (
                      <div className="trip-card-countdown">
                        <span className="countdown-number">{daysUntil}</span>
                        <span className="countdown-label">days to go</span>
                      </div>
                    )}
                  </div>
                  <div className="trip-card-body">
                    <h3>{trip.destination.name}</h3>
                    <p className="trip-card-country">{trip.destination.country}</p>
                    <div className="trip-card-meta">
                      <span>📅 {formatDate(trip.startDate)} — {formatDate(trip.endDate)}</span>
                      <span>👥 {trip.travelers} traveler{trip.travelers > 1 ? 's' : ''}</span>
                    </div>
                    <div className="trip-card-footer">
                      <span className="trip-card-budget">
                        {formatCurrency(trip.estimatedCost.total)}
                      </span>
                      <span className="trip-card-days">{trip.days} days</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Trending Destinations */}
      <section className="dashboard-section animate-fade-in-up delay-3">
        <div className="section-header">
          <h2>Trending Destinations</h2>
          <button className="btn btn-ghost" onClick={() => navigate('/explore')}>View All →</button>
        </div>
        <div className="trending-scroll">
          {trending.map(dest => (
            <div
              className="trending-card"
              key={dest.id}
              onClick={() => navigate('/new-trip', { state: { destinationId: dest.id } })}
              id={`trending-${dest.id}`}
            >
              <div className="trending-card-image" style={{
                backgroundImage: `url(${dest.image})`,
              }}>
                <div className="trending-card-overlay">
                  <span className="trending-emoji">{dest.emoji}</span>
                  <div className="trending-rating">⭐ {dest.rating}</div>
                </div>
              </div>
              <div className="trending-card-info">
                <h4>{dest.name}</h4>
                <p>{dest.country}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Empty State */}
      {trips.length === 0 && (
        <section className="dashboard-empty animate-fade-in-up delay-2">
          <div className="empty-state">
            <div className="empty-state-icon">🗺️</div>
            <h3>No trips planned yet</h3>
            <p>Start your journey by planning your first trip. Our intelligent engine will create the perfect itinerary for you.</p>
            <button className="btn btn-accent btn-lg" onClick={() => navigate('/new-trip')}>
              ✨ Create Your First Trip
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
