import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { destinations, categoryLabels } from '../data/destinations';
import useTripStore from '../store/tripStore';
import { estimateBudget } from '../utils/budgetCalculator';
import { addDays, formatCurrency, getTodayStr, getSeasonForDate } from '../utils/helpers';
import './NewTrip.css';

const travelStyles = [
  { id: 'adventure', emoji: '🧗', label: 'Adventure' },
  { id: 'relaxation', emoji: '🧘', label: 'Relaxation' },
  { id: 'cultural', emoji: '🎭', label: 'Cultural' },
  { id: 'foodie', emoji: '🍜', label: 'Foodie' },
  { id: 'nightlife', emoji: '🌃', label: 'Nightlife' },
  { id: 'luxury', emoji: '💎', label: 'Luxury' },
  { id: 'budget', emoji: '💰', label: 'Budget' },
];

const STEPS = ['Destination', 'Dates', 'Travelers', 'Style', 'Budget', 'Review'];

export default function NewTrip() {
  const navigate = useNavigate();
  const location = useLocation();
  const createTrip = useTripStore(s => s.createTrip);

  const [step, setStep] = useState(0);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    destinationId: location.state?.destinationId || '',
    startDate: addDays(getTodayStr(), 14),
    endDate: addDays(getTodayStr(), 21),
    travelers: 2,
    preferences: [],
    budget: 2000,
  });
  const [generating, setGenerating] = useState(false);

  const selectedDest = destinations.find(d => d.id === form.destinationId);
  const days = selectedDest ? Math.max(1, Math.ceil((new Date(form.endDate) - new Date(form.startDate)) / 86400000)) : 7;
  const estimate = selectedDest ? estimateBudget(selectedDest, days, form.travelers) : null;

  useEffect(() => {
    if (location.state?.destinationId) {
      setStep(1);
    }
  }, [location.state]);

  const filteredDestinations = destinations.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.country.toLowerCase().includes(search.toLowerCase())
  );

  const togglePreference = (id) => {
    setForm(prev => ({
      ...prev,
      preferences: prev.preferences.includes(id)
        ? prev.preferences.filter(p => p !== id)
        : [...prev.preferences, id],
    }));
  };

  const canNext = () => {
    if (step === 0) return !!form.destinationId;
    if (step === 1) return form.startDate && form.endDate && form.endDate > form.startDate;
    if (step === 2) return form.travelers >= 1;
    if (step === 3) return form.preferences.length > 0;
    if (step === 4) return form.budget > 0;
    return true;
  };

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const trip = createTrip({
        destinationId: form.destinationId,
        startDate: form.startDate,
        endDate: form.endDate,
        days,
        travelers: form.travelers,
        preferences: form.preferences,
        budget: form.budget,
      });
      if (trip) {
        navigate(`/trip/${trip.id}`);
      }
      setGenerating(false);
    }, 1500);
  };

  return (
    <div className="page-container">
      <div className="wizard-container animate-fade-in-up">
        {/* Progress Bar */}
        <div className="wizard-progress">
          {STEPS.map((s, i) => (
            <div key={s} className={`wizard-step ${i <= step ? 'active' : ''} ${i < step ? 'completed' : ''}`}>
              <div className="wizard-step-dot">
                {i < step ? '✓' : i + 1}
              </div>
              <span className="wizard-step-label">{s}</span>
            </div>
          ))}
          <div className="wizard-progress-bar">
            <div className="wizard-progress-fill" style={{ width: `${(step / (STEPS.length - 1)) * 100}%` }} />
          </div>
        </div>

        {/* Step Content */}
        <div className="wizard-content">
          {/* Step 0: Destination */}
          {step === 0 && (
            <div className="wizard-step-content animate-fade-in-up" id="step-destination">
              <h2>Where do you want to go? 🌍</h2>
              <p>Choose your dream destination</p>
              <div className="wizard-search">
                <span className="wizard-search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  id="destination-search-input"
                />
              </div>
              <div className="destination-grid">
                {filteredDestinations.map(dest => (
                  <div
                    key={dest.id}
                    className={`destination-option ${form.destinationId === dest.id ? 'selected' : ''}`}
                    onClick={() => setForm(p => ({ ...p, destinationId: dest.id }))}
                    id={`dest-option-${dest.id}`}
                  >
                    <div className="destination-option-image" style={{ backgroundImage: `url(${dest.image})` }}>
                      <div className="destination-option-overlay">
                        <span className="destination-option-emoji">{dest.emoji}</span>
                      </div>
                      {form.destinationId === dest.id && <div className="destination-selected-badge">✓</div>}
                    </div>
                    <div className="destination-option-info">
                      <strong>{dest.name}</strong>
                      <span>{dest.country}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Dates */}
          {step === 1 && (
            <div className="wizard-step-content animate-fade-in-up" id="step-dates">
              <h2>When are you traveling? 📅</h2>
              <p>Select your trip dates</p>
              {selectedDest && (
                <div className="season-hint">
                  <span>💡</span>
                  Best time to visit {selectedDest.name}: {selectedDest.bestSeasons.join(', ')}
                  {selectedDest.bestSeasons.includes(getSeasonForDate(form.startDate)) && (
                    <span className="tag tag-emerald" style={{ marginLeft: 8 }}>Great choice!</span>
                  )}
                </div>
              )}
              <div className="date-inputs">
                <div className="date-field">
                  <label>Start Date</label>
                  <input type="date" value={form.startDate}
                    onChange={e => setForm(p => ({ ...p, startDate: e.target.value }))}
                    min={getTodayStr()} id="start-date-input" />
                </div>
                <div className="date-field">
                  <label>End Date</label>
                  <input type="date" value={form.endDate}
                    onChange={e => setForm(p => ({ ...p, endDate: e.target.value }))}
                    min={form.startDate} id="end-date-input" />
                </div>
              </div>
              <div className="date-summary glass-card-static">
                <span className="date-summary-icon">🗓️</span>
                <span className="date-summary-text">{days} day{days > 1 ? 's' : ''} trip</span>
              </div>
            </div>
          )}

          {/* Step 2: Travelers */}
          {step === 2 && (
            <div className="wizard-step-content animate-fade-in-up" id="step-travelers">
              <h2>Who's coming along? 👥</h2>
              <p>Set the number of travelers</p>
              <div className="traveler-counter">
                <button className="btn btn-secondary btn-icon"
                  onClick={() => setForm(p => ({ ...p, travelers: Math.max(1, p.travelers - 1) }))}
                  id="travelers-minus">−</button>
                <div className="traveler-count">
                  <span className="traveler-number">{form.travelers}</span>
                  <span className="traveler-label">Traveler{form.travelers > 1 ? 's' : ''}</span>
                </div>
                <button className="btn btn-secondary btn-icon"
                  onClick={() => setForm(p => ({ ...p, travelers: Math.min(20, p.travelers + 1) }))}
                  id="travelers-plus">+</button>
              </div>
              <div className="traveler-presets">
                {[{ n: 1, l: '🧍 Solo' }, { n: 2, l: '💑 Couple' }, { n: 4, l: '👨‍👩‍👧‍👦 Family' }, { n: 6, l: '👯 Group' }].map(p => (
                  <button key={p.n}
                    className={`preset-btn ${form.travelers === p.n ? 'active' : ''}`}
                    onClick={() => setForm(prev => ({ ...prev, travelers: p.n }))}
                  >{p.l}</button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Style */}
          {step === 3 && (
            <div className="wizard-step-content animate-fade-in-up" id="step-style">
              <h2>What's your travel style? 🎨</h2>
              <p>Select one or more preferences</p>
              <div className="style-grid">
                {travelStyles.map(style => (
                  <div
                    key={style.id}
                    className={`style-option ${form.preferences.includes(style.id) ? 'selected' : ''}`}
                    onClick={() => togglePreference(style.id)}
                    id={`style-${style.id}`}
                  >
                    <span className="style-emoji">{style.emoji}</span>
                    <span className="style-label">{style.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Budget */}
          {step === 4 && (
            <div className="wizard-step-content animate-fade-in-up" id="step-budget">
              <h2>What's your budget? 💰</h2>
              <p>Set your total trip budget in USD</p>
              <div className="budget-input-group">
                <span className="budget-currency">$</span>
                <input type="number" className="budget-input" value={form.budget}
                  onChange={e => setForm(p => ({ ...p, budget: Math.max(0, parseInt(e.target.value) || 0) }))}
                  id="budget-input" />
              </div>
              <input type="range" className="budget-slider" min="200" max="20000" step="100"
                value={form.budget}
                onChange={e => setForm(p => ({ ...p, budget: parseInt(e.target.value) }))}
                id="budget-slider" />
              <div className="budget-labels">
                <span>$200</span><span>$5k</span><span>$10k</span><span>$20k</span>
              </div>
              {estimate && (
                <div className="budget-estimate glass-card-static">
                  <div className="budget-estimate-header">
                    <span>📊</span>
                    <span>Estimated cost for {selectedDest?.name}</span>
                  </div>
                  <div className="budget-estimate-amount">
                    {formatCurrency(estimate.total)}
                  </div>
                  <div className={`budget-estimate-status ${estimate.total <= form.budget ? 'within' : 'over'}`}>
                    {estimate.total <= form.budget
                      ? `✅ ${formatCurrency(form.budget - estimate.total)} under budget`
                      : `⚠️ ${formatCurrency(estimate.total - form.budget)} over budget`
                    }
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Review */}
          {step === 5 && (
            <div className="wizard-step-content animate-fade-in-up" id="step-review">
              <h2>Ready for takeoff! 🚀</h2>
              <p>Review your trip details</p>
              {selectedDest && (
                <div className="review-card glass-card-static">
                  <div className="review-hero" style={{ backgroundImage: `url(${selectedDest.image})` }}>
                    <div className="review-hero-overlay">
                      <span className="review-hero-emoji">{selectedDest.emoji}</span>
                      <h3>{selectedDest.name}, {selectedDest.country}</h3>
                    </div>
                  </div>
                  <div className="review-details">
                    <div className="review-row"><span>📅 Dates</span><span>{form.startDate} → {form.endDate} ({days} days)</span></div>
                    <div className="review-row"><span>👥 Travelers</span><span>{form.travelers}</span></div>
                    <div className="review-row"><span>🎨 Style</span><span>{form.preferences.map(p => travelStyles.find(s => s.id === p)?.emoji).join(' ')}</span></div>
                    <div className="review-row"><span>💰 Budget</span><span>{formatCurrency(form.budget)}</span></div>
                    {estimate && <div className="review-row"><span>📊 Estimated</span><span>{formatCurrency(estimate.total)}</span></div>}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="wizard-nav">
          <button className="btn btn-ghost" onClick={() => step > 0 ? setStep(step - 1) : navigate('/')}
            id="wizard-back-btn">
            ← {step > 0 ? 'Back' : 'Cancel'}
          </button>
          {step < STEPS.length - 1 ? (
            <button className="btn btn-primary" onClick={() => setStep(step + 1)} disabled={!canNext()}
              id="wizard-next-btn">
              Next →
            </button>
          ) : (
            <button className="btn btn-accent btn-lg" onClick={handleGenerate} disabled={generating}
              id="wizard-generate-btn">
              {generating ? (
                <><span className="animate-spin" style={{ display: 'inline-block' }}>⚡</span> Generating...</>
              ) : (
                <>✨ Generate Itinerary</>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
