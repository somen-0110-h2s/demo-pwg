export function estimateBudget(destination, days, travelers) {
  const { avgCosts } = destination;
  const perDay = {
    accommodation: avgCosts.hotel * Math.ceil(travelers / 2),
    food: avgCosts.food * travelers,
    transport: avgCosts.transport * travelers,
    activities: avgCosts.activity * travelers,
    misc: Math.round((avgCosts.food * 0.3 + avgCosts.transport * 0.2) * travelers),
  };

  const total = Object.values(perDay).reduce((s, v) => s + v, 0) * days;
  const breakdown = {};
  for (const [key, val] of Object.entries(perDay)) {
    breakdown[key] = val * days;
  }

  return { perDay, total, breakdown };
}

export function getBudgetLevel(totalPerDay) {
  if (totalPerDay < 100) return { label: 'Budget', emoji: '💰', color: '#10b981' };
  if (totalPerDay < 250) return { label: 'Mid-Range', emoji: '💵', color: '#f59e0b' };
  if (totalPerDay < 500) return { label: 'Premium', emoji: '💎', color: '#8b5cf6' };
  return { label: 'Luxury', emoji: '👑', color: '#f43f5e' };
}

export function getBudgetHealth(budget, estimated) {
  const ratio = estimated / budget;
  if (ratio <= 0.7) return { status: 'excellent', label: 'Under Budget', color: '#10b981', emoji: '✅' };
  if (ratio <= 0.9) return { status: 'good', label: 'On Track', color: '#06b6d4', emoji: '👍' };
  if (ratio <= 1.0) return { status: 'tight', label: 'Tight Budget', color: '#f59e0b', emoji: '⚠️' };
  return { status: 'over', label: 'Over Budget', color: '#f43f5e', emoji: '🚨' };
}

export const budgetCategories = {
  accommodation: { label: 'Accommodation', emoji: '🏨', color: '#06b6d4' },
  food:          { label: 'Food & Dining', emoji: '🍽️', color: '#f59e0b' },
  transport:     { label: 'Transport', emoji: '🚕', color: '#8b5cf6' },
  activities:    { label: 'Activities', emoji: '🎯', color: '#10b981' },
  misc:          { label: 'Miscellaneous', emoji: '📦', color: '#ec4899' },
};
