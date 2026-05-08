import { create } from 'zustand';
import { generateId } from '../utils/helpers';
import { generateItinerary } from '../utils/itineraryEngine';
import { estimateBudget } from '../utils/budgetCalculator';
import { generateForecast } from '../data/weather';
import { getPackingList } from '../data/packingTemplates';
import { getDestinationById } from '../data/destinations';

const useTripStore = create((set, get) => ({
  trips: [],
  activeTrip: null,

  createTrip: ({ destinationId, startDate, endDate, days, travelers, preferences, budget }) => {
    const destination = getDestinationById(destinationId);
    if (!destination) return null;

    const itinerary = generateItinerary({
      destination,
      startDate,
      days,
      preferences,
      budget,
      travelers,
    });

    const estimate = estimateBudget(destination, days, travelers);
    const forecast = generateForecast(destinationId, startDate, days);
    const packingList = getPackingList(destination.categories);

    const trip = {
      id: generateId(),
      destinationId,
      destination,
      startDate,
      endDate,
      days,
      travelers,
      preferences,
      budget,
      estimatedCost: estimate,
      itinerary,
      forecast,
      packingList,
      createdAt: new Date().toISOString(),
      status: 'planned',
    };

    set(state => ({
      trips: [trip, ...state.trips],
      activeTrip: trip,
    }));

    return trip;
  },

  setActiveTrip: (tripId) => {
    const trip = get().trips.find(t => t.id === tripId);
    set({ activeTrip: trip || null });
  },

  deleteTrip: (tripId) => {
    set(state => ({
      trips: state.trips.filter(t => t.id !== tripId),
      activeTrip: state.activeTrip?.id === tripId ? null : state.activeTrip,
    }));
  },

  updateItinerary: (tripId, newItinerary) => {
    set(state => ({
      trips: state.trips.map(t =>
        t.id === tripId ? { ...t, itinerary: newItinerary } : t
      ),
      activeTrip: state.activeTrip?.id === tripId
        ? { ...state.activeTrip, itinerary: newItinerary }
        : state.activeTrip,
    }));
  },

  reorderActivities: (tripId, dayIndex, fromIndex, toIndex) => {
    const trip = get().trips.find(t => t.id === tripId);
    if (!trip) return;

    const newItinerary = [...trip.itinerary];
    const day = { ...newItinerary[dayIndex] };
    const activities = [...day.activities];
    const [moved] = activities.splice(fromIndex, 1);
    activities.splice(toIndex, 0, moved);
    day.activities = activities;
    newItinerary[dayIndex] = day;

    get().updateItinerary(tripId, newItinerary);
  },

  removeActivity: (tripId, dayIndex, activityId) => {
    const trip = get().trips.find(t => t.id === tripId);
    if (!trip) return;

    const newItinerary = [...trip.itinerary];
    const day = { ...newItinerary[dayIndex] };
    day.activities = day.activities.filter(a => a.id !== activityId);
    day.totalCost = day.activities.reduce((sum, a) => sum + a.cost, 0);
    newItinerary[dayIndex] = day;

    get().updateItinerary(tripId, newItinerary);
  },

  togglePackingItem: (tripId, categoryIdx, itemIdx) => {
    const trip = get().trips.find(t => t.id === tripId);
    if (!trip) return;

    const newPacking = trip.packingList.map((cat, ci) => {
      if (ci !== categoryIdx) return cat;
      return {
        ...cat,
        items: cat.items.map((item, ii) => {
          if (ii !== itemIdx) return item;
          return { ...item, packed: !item.packed };
        }),
      };
    });

    set(state => ({
      trips: state.trips.map(t =>
        t.id === tripId ? { ...t, packingList: newPacking } : t
      ),
      activeTrip: state.activeTrip?.id === tripId
        ? { ...state.activeTrip, packingList: newPacking }
        : state.activeTrip,
    }));
  },

  regenerateItinerary: (tripId) => {
    const trip = get().trips.find(t => t.id === tripId);
    if (!trip) return;

    const newItinerary = generateItinerary({
      destination: trip.destination,
      startDate: trip.startDate,
      days: trip.days,
      preferences: trip.preferences,
      budget: trip.budget,
      travelers: trip.travelers,
    });

    get().updateItinerary(tripId, newItinerary);
  },
}));

export default useTripStore;
