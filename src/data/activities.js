const activityTemplates = {
  sightseeing: [
    { name: 'Guided Walking Tour', duration: 3, costRange: [15, 40], timePreference: 'morning', difficulty: 'easy', rating: 4.5 },
    { name: 'Museum Visit', duration: 2.5, costRange: [10, 30], timePreference: 'morning', difficulty: 'easy', rating: 4.6 },
    { name: 'Landmark Photo Tour', duration: 2, costRange: [0, 15], timePreference: 'morning', difficulty: 'easy', rating: 4.3 },
    { name: 'Historical Monument Visit', duration: 2, costRange: [5, 25], timePreference: 'morning', difficulty: 'easy', rating: 4.4 },
    { name: 'Art Gallery Exhibition', duration: 2, costRange: [10, 25], timePreference: 'afternoon', difficulty: 'easy', rating: 4.5 },
    { name: 'Panoramic Viewpoint Visit', duration: 1.5, costRange: [0, 20], timePreference: 'afternoon', difficulty: 'moderate', rating: 4.7 },
    { name: 'Architecture Tour', duration: 2.5, costRange: [20, 45], timePreference: 'morning', difficulty: 'easy', rating: 4.4 },
    { name: 'Hop-on Hop-off Bus Tour', duration: 4, costRange: [25, 50], timePreference: 'morning', difficulty: 'easy', rating: 4.0 },
  ],
  dining: [
    { name: 'Local Food Tour', duration: 3, costRange: [30, 70], timePreference: 'lunch', difficulty: 'easy', rating: 4.8 },
    { name: 'Fine Dining Experience', duration: 2.5, costRange: [60, 150], timePreference: 'evening', difficulty: 'easy', rating: 4.7 },
    { name: 'Street Food Adventure', duration: 2, costRange: [10, 25], timePreference: 'lunch', difficulty: 'easy', rating: 4.6 },
    { name: 'Cooking Class', duration: 3.5, costRange: [40, 80], timePreference: 'morning', difficulty: 'easy', rating: 4.8 },
    { name: 'Market Food Tasting', duration: 2, costRange: [15, 35], timePreference: 'morning', difficulty: 'easy', rating: 4.5 },
    { name: 'Rooftop Dinner', duration: 2, costRange: [50, 120], timePreference: 'evening', difficulty: 'easy', rating: 4.6 },
    { name: 'Wine/Sake Tasting', duration: 2, costRange: [25, 60], timePreference: 'afternoon', difficulty: 'easy', rating: 4.5 },
    { name: 'Brunch at Popular Café', duration: 1.5, costRange: [15, 35], timePreference: 'morning', difficulty: 'easy', rating: 4.4 },
  ],
  adventure: [
    { name: 'Hiking Expedition', duration: 5, costRange: [10, 40], timePreference: 'morning', difficulty: 'hard', rating: 4.7 },
    { name: 'Snorkeling / Diving', duration: 3, costRange: [30, 80], timePreference: 'morning', difficulty: 'moderate', rating: 4.8 },
    { name: 'Zip-lining', duration: 2, costRange: [35, 70], timePreference: 'morning', difficulty: 'moderate', rating: 4.6 },
    { name: 'Mountain Biking', duration: 3, costRange: [25, 55], timePreference: 'morning', difficulty: 'hard', rating: 4.5 },
    { name: 'Kayaking / Paddleboarding', duration: 2.5, costRange: [20, 50], timePreference: 'morning', difficulty: 'moderate', rating: 4.6 },
    { name: 'Rock Climbing', duration: 3, costRange: [30, 65], timePreference: 'morning', difficulty: 'hard', rating: 4.5 },
    { name: 'Surfing Lesson', duration: 2, costRange: [30, 60], timePreference: 'morning', difficulty: 'moderate', rating: 4.4 },
    { name: 'Paragliding', duration: 1.5, costRange: [60, 120], timePreference: 'morning', difficulty: 'moderate', rating: 4.8 },
  ],
  relaxation: [
    { name: 'Spa & Wellness Session', duration: 3, costRange: [40, 100], timePreference: 'afternoon', difficulty: 'easy', rating: 4.7 },
    { name: 'Beach Day', duration: 4, costRange: [0, 15], timePreference: 'morning', difficulty: 'easy', rating: 4.5 },
    { name: 'Hot Springs Visit', duration: 2.5, costRange: [15, 40], timePreference: 'afternoon', difficulty: 'easy', rating: 4.6 },
    { name: 'Sunset Yoga Session', duration: 1.5, costRange: [10, 25], timePreference: 'evening', difficulty: 'easy', rating: 4.4 },
    { name: 'Garden / Park Stroll', duration: 2, costRange: [0, 10], timePreference: 'afternoon', difficulty: 'easy', rating: 4.3 },
    { name: 'Boat Cruise', duration: 3, costRange: [30, 80], timePreference: 'afternoon', difficulty: 'easy', rating: 4.6 },
  ],
  nightlife: [
    { name: 'Rooftop Bar Hopping', duration: 3, costRange: [30, 70], timePreference: 'evening', difficulty: 'easy', rating: 4.5 },
    { name: 'Live Music Show', duration: 2.5, costRange: [20, 60], timePreference: 'evening', difficulty: 'easy', rating: 4.6 },
    { name: 'Night Market Exploration', duration: 2, costRange: [10, 30], timePreference: 'evening', difficulty: 'easy', rating: 4.5 },
    { name: 'Cultural Performance', duration: 2, costRange: [25, 65], timePreference: 'evening', difficulty: 'easy', rating: 4.7 },
    { name: 'Sunset Cocktail Experience', duration: 2, costRange: [20, 50], timePreference: 'evening', difficulty: 'easy', rating: 4.4 },
    { name: 'Pub Crawl', duration: 3.5, costRange: [25, 55], timePreference: 'evening', difficulty: 'easy', rating: 4.3 },
  ],
  shopping: [
    { name: 'Local Market Shopping', duration: 2.5, costRange: [0, 20], timePreference: 'morning', difficulty: 'easy', rating: 4.3 },
    { name: 'Artisan Workshop Visit', duration: 2, costRange: [5, 20], timePreference: 'afternoon', difficulty: 'easy', rating: 4.5 },
    { name: 'Souvenir Shopping', duration: 1.5, costRange: [0, 15], timePreference: 'afternoon', difficulty: 'easy', rating: 4.0 },
    { name: 'Luxury Shopping District', duration: 2.5, costRange: [0, 30], timePreference: 'afternoon', difficulty: 'easy', rating: 4.2 },
  ],
};

export const activityTypes = Object.keys(activityTemplates);

export const activityTypeConfig = {
  sightseeing: { emoji: '📸', color: '#06b6d4', label: 'Sightseeing' },
  dining:      { emoji: '🍽️', color: '#f59e0b', label: 'Dining' },
  adventure:   { emoji: '🧗', color: '#f43f5e', label: 'Adventure' },
  relaxation:  { emoji: '🧘', color: '#10b981', label: 'Relaxation' },
  nightlife:   { emoji: '🌙', color: '#8b5cf6', label: 'Nightlife' },
  shopping:    { emoji: '🛍️', color: '#ec4899', label: 'Shopping' },
};

export function getActivitiesByType(type) {
  return (activityTemplates[type] || []).map((a, i) => ({
    ...a,
    id: `${type}-${i}`,
    type,
  }));
}

export function getAllActivities() {
  const all = [];
  for (const type of activityTypes) {
    all.push(...getActivitiesByType(type));
  }
  return all;
}

export function getRandomActivities(type, count = 3) {
  const pool = getActivitiesByType(type);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, pool.length));
}

export default activityTemplates;
