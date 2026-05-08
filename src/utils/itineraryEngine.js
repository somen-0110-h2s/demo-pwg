import { getAllActivities } from '../data/activities';
import { generateId, shuffleArray } from './helpers';

const timeSlots = [
  { id: 'morning', label: 'Morning', start: '09:00', end: '12:00', hours: 3 },
  { id: 'lunch', label: 'Lunch', start: '12:00', end: '14:00', hours: 2 },
  { id: 'afternoon', label: 'Afternoon', start: '14:00', end: '17:30', hours: 3.5 },
  { id: 'evening', label: 'Evening', start: '18:00', end: '22:00', hours: 4 },
];

const preferenceWeights = {
  adventure:  { adventure: 3, sightseeing: 1, dining: 1, relaxation: 0.5, nightlife: 1, shopping: 0.5 },
  relaxation: { relaxation: 3, dining: 2, sightseeing: 1, shopping: 1, adventure: 0.3, nightlife: 0.5 },
  cultural:   { sightseeing: 3, dining: 1.5, shopping: 1, nightlife: 1, adventure: 0.5, relaxation: 1 },
  foodie:     { dining: 3, sightseeing: 1, shopping: 1.5, nightlife: 1.5, relaxation: 0.5, adventure: 0.5 },
  nightlife:  { nightlife: 3, dining: 2, sightseeing: 1, shopping: 1, adventure: 0.5, relaxation: 0.5 },
  budget:     { sightseeing: 2, dining: 1, adventure: 1.5, relaxation: 1, nightlife: 0.5, shopping: 0.5 },
  luxury:     { dining: 2, relaxation: 2.5, sightseeing: 1.5, nightlife: 1.5, shopping: 2, adventure: 0.5 },
};

function getWeightedActivities(preferences, allActivities, budgetPerPerson) {
  const weights = {};
  preferences.forEach(pref => {
    const pw = preferenceWeights[pref] || {};
    Object.entries(pw).forEach(([type, w]) => {
      weights[type] = (weights[type] || 0) + w;
    });
  });

  if (Object.keys(weights).length === 0) {
    Object.keys(preferenceWeights.cultural).forEach(t => { weights[t] = 1; });
  }

  return allActivities
    .map(a => {
      const w = weights[a.type] || 0.5;
      const avgCost = (a.costRange[0] + a.costRange[1]) / 2;
      const budgetFit = budgetPerPerson > 0 ? Math.max(0.2, 1 - (avgCost / budgetPerPerson) * 0.3) : 1;
      return { ...a, score: w * budgetFit * (0.8 + Math.random() * 0.4) };
    })
    .sort((a, b) => b.score - a.score);
}

function mapTimePreferenceToSlot(timePref) {
  if (timePref === 'morning') return 'morning';
  if (timePref === 'lunch') return 'lunch';
  if (timePref === 'afternoon') return 'afternoon';
  if (timePref === 'evening') return 'evening';
  return 'afternoon';
}

function addTimeToSlot(slot, offsetHours) {
  const [h, m] = slot.start.split(':').map(Number);
  const totalMins = (h * 60 + m) + (offsetHours * 60);
  const newH = Math.floor(totalMins / 60);
  const newM = Math.round(totalMins % 60);
  return `${String(newH).padStart(2, '0')}:${String(newM).padStart(2, '0')}`;
}

export function generateItinerary({ destination, startDate, days, preferences, budget, travelers }) {
  const allActivities = getAllActivities();
  const dailyBudgetPerPerson = budget > 0 ? (budget / days / Math.max(1, travelers)) : 999;
  const weighted = getWeightedActivities(preferences, allActivities, dailyBudgetPerPerson);

  const usedNames = new Set();
  const itinerary = [];

  for (let day = 0; day < days; day++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + day);
    const dateStr = date.toISOString().split('T')[0];

    const dayPlan = {
      day: day + 1,
      date: dateStr,
      activities: [],
    };

    const slotsFilled = {};
    timeSlots.forEach(s => { slotsFilled[s.id] = 0; });

    const dayActivities = shuffleArray(weighted).sort((a, b) => b.score - a.score);

    for (const activity of dayActivities) {
      if (dayPlan.activities.length >= 4) break;

      if (usedNames.has(activity.name) && dayPlan.activities.length > 1) continue;

      const preferredSlot = mapTimePreferenceToSlot(activity.timePreference);
      let targetSlot = preferredSlot;

      if (slotsFilled[targetSlot] >= 1) {
        const available = timeSlots.find(s => slotsFilled[s.id] < 1 && s.id !== 'lunch');
        if (!available) continue;
        targetSlot = available.id;
      }

      const slotInfo = timeSlots.find(s => s.id === targetSlot);
      if (!slotInfo) continue;

      if (activity.duration > slotInfo.hours + 0.5) continue;

      const lastInSlot = dayPlan.activities.filter(a => a.slot === targetSlot);
      if (lastInSlot.length > 0 && lastInSlot[lastInSlot.length - 1].type === activity.type) continue;

      const offset = slotsFilled[targetSlot] * 0.5;
      const startTime = addTimeToSlot(slotInfo, offset);
      const avgCost = Math.round((activity.costRange[0] + activity.costRange[1]) / 2);

      dayPlan.activities.push({
        id: generateId(),
        name: activity.name,
        type: activity.type,
        duration: activity.duration,
        cost: avgCost * Math.max(1, travelers),
        costPerPerson: avgCost,
        slot: targetSlot,
        startTime,
        rating: activity.rating,
        difficulty: activity.difficulty,
      });

      slotsFilled[targetSlot]++;
      usedNames.add(activity.name);
    }

    dayPlan.activities.sort((a, b) => {
      const slotOrder = { morning: 0, lunch: 1, afternoon: 2, evening: 3 };
      return (slotOrder[a.slot] || 0) - (slotOrder[b.slot] || 0);
    });

    dayPlan.totalCost = dayPlan.activities.reduce((sum, a) => sum + a.cost, 0);
    itinerary.push(dayPlan);
  }

  return itinerary;
}

export { timeSlots };
