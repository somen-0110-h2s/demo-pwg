export const destinations = [
  {
    id: 'paris', name: 'Paris', country: 'France', continent: 'Europe', emoji: '🗼',
    tagline: 'The City of Light',
    description: 'Experience world-class art, iconic architecture, and unparalleled cuisine in the romantic capital of France.',
    highlights: ['Eiffel Tower', 'Louvre Museum', 'Champs-Élysées', 'Montmartre', 'Seine River Cruise'],
    categories: ['city', 'cultural', 'romantic'],
    bestSeasons: ['spring', 'fall'],
    avgCosts: { hotel: 180, food: 60, transport: 15, activity: 25 },
    currency: 'EUR', language: 'French', timezone: 'CET', rating: 4.8,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
    color: '#e8a87c'
  },
  {
    id: 'tokyo', name: 'Tokyo', country: 'Japan', continent: 'Asia', emoji: '🏯',
    tagline: 'Where Tradition Meets Future',
    description: 'A dazzling blend of ultra-modern technology, ancient temples, and the world\'s finest culinary scene.',
    highlights: ['Shibuya Crossing', 'Senso-ji Temple', 'Akihabara', 'Tsukiji Market', 'Mt. Fuji Day Trip'],
    categories: ['city', 'cultural', 'foodie'],
    bestSeasons: ['spring', 'fall'],
    avgCosts: { hotel: 150, food: 40, transport: 12, activity: 20 },
    currency: 'JPY', language: 'Japanese', timezone: 'JST', rating: 4.9,
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    color: '#ff6b6b'
  },
  {
    id: 'bali', name: 'Bali', country: 'Indonesia', continent: 'Asia', emoji: '🌴',
    tagline: 'Island of the Gods',
    description: 'Tropical paradise with stunning rice terraces, ancient temples, vibrant nightlife, and world-class surfing.',
    highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Seminyak Beach', 'Mt. Batur Sunrise', 'Monkey Forest'],
    categories: ['beach', 'adventure', 'cultural'],
    bestSeasons: ['spring', 'summer'],
    avgCosts: { hotel: 60, food: 15, transport: 8, activity: 15 },
    currency: 'IDR', language: 'Indonesian', timezone: 'WITA', rating: 4.7,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80',
    color: '#38b000'
  },
  {
    id: 'new-york', name: 'New York', country: 'United States', continent: 'North America', emoji: '🗽',
    tagline: 'The City That Never Sleeps',
    description: 'The ultimate urban adventure with iconic landmarks, Broadway shows, world-class dining, and endless energy.',
    highlights: ['Central Park', 'Times Square', 'Statue of Liberty', 'Brooklyn Bridge', 'Broadway'],
    categories: ['city', 'cultural', 'nightlife'],
    bestSeasons: ['spring', 'fall'],
    avgCosts: { hotel: 250, food: 55, transport: 15, activity: 35 },
    currency: 'USD', language: 'English', timezone: 'EST', rating: 4.7,
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&q=80',
    color: '#4361ee'
  },
  {
    id: 'santorini', name: 'Santorini', country: 'Greece', continent: 'Europe', emoji: '🏝️',
    tagline: 'Sunset Paradise',
    description: 'Whitewashed buildings, stunning caldera views, incredible sunsets, and Mediterranean charm.',
    highlights: ['Oia Sunset', 'Red Beach', 'Akrotiri Ruins', 'Wine Tasting', 'Caldera Cruise'],
    categories: ['beach', 'romantic', 'cultural'],
    bestSeasons: ['spring', 'summer'],
    avgCosts: { hotel: 200, food: 45, transport: 20, activity: 30 },
    currency: 'EUR', language: 'Greek', timezone: 'EET', rating: 4.9,
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80',
    color: '#00b4d8'
  },
  {
    id: 'dubai', name: 'Dubai', country: 'UAE', continent: 'Asia', emoji: '🏙️',
    tagline: 'City of Gold',
    description: 'A futuristic metropolis of record-breaking architecture, luxury shopping, and desert adventures.',
    highlights: ['Burj Khalifa', 'Dubai Mall', 'Desert Safari', 'Palm Jumeirah', 'Gold Souk'],
    categories: ['city', 'luxury', 'adventure'],
    bestSeasons: ['fall', 'winter'],
    avgCosts: { hotel: 220, food: 50, transport: 18, activity: 40 },
    currency: 'AED', language: 'Arabic', timezone: 'GST', rating: 4.6,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800&q=80',
    color: '#ffd60a'
  },
  {
    id: 'rome', name: 'Rome', country: 'Italy', continent: 'Europe', emoji: '🏛️',
    tagline: 'The Eternal City',
    description: 'Walk through millennia of history, savor authentic Italian cuisine, and marvel at Renaissance masterpieces.',
    highlights: ['Colosseum', 'Vatican City', 'Trevi Fountain', 'Roman Forum', 'Trastevere'],
    categories: ['city', 'cultural', 'foodie'],
    bestSeasons: ['spring', 'fall'],
    avgCosts: { hotel: 160, food: 40, transport: 10, activity: 20 },
    currency: 'EUR', language: 'Italian', timezone: 'CET', rating: 4.8,
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
    color: '#c9184a'
  },
  {
    id: 'swiss-alps', name: 'Swiss Alps', country: 'Switzerland', continent: 'Europe', emoji: '🏔️',
    tagline: 'Peak Perfection',
    description: 'Breathtaking mountain scenery, world-class skiing, charming villages, and pristine alpine lakes.',
    highlights: ['Matterhorn', 'Jungfrau Region', 'Lake Lucerne', 'Glacier Express', 'Zermatt'],
    categories: ['mountain', 'adventure', 'nature'],
    bestSeasons: ['winter', 'summer'],
    avgCosts: { hotel: 250, food: 60, transport: 25, activity: 45 },
    currency: 'CHF', language: 'German', timezone: 'CET', rating: 4.8,
    image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80',
    color: '#90e0ef'
  },
  {
    id: 'marrakech', name: 'Marrakech', country: 'Morocco', continent: 'Africa', emoji: '🕌',
    tagline: 'Gateway to the Sahara',
    description: 'Vibrant souks, stunning palaces, aromatic gardens, and an intoxicating blend of cultures.',
    highlights: ['Jemaa el-Fnaa', 'Majorelle Garden', 'Bahia Palace', 'Medina Souks', 'Atlas Mountains'],
    categories: ['cultural', 'adventure', 'budget'],
    bestSeasons: ['spring', 'fall'],
    avgCosts: { hotel: 70, food: 15, transport: 5, activity: 12 },
    currency: 'MAD', language: 'Arabic', timezone: 'WET', rating: 4.5,
    image: 'https://images.unsplash.com/photo-1587974928442-77dc3e0dba72?w=800&q=80',
    color: '#e85d04'
  },
  {
    id: 'kyoto', name: 'Kyoto', country: 'Japan', continent: 'Asia', emoji: '⛩️',
    tagline: 'Ancient Imperial Capital',
    description: 'Classical Buddhist temples, bamboo forests, traditional tea houses, and geisha districts.',
    highlights: ['Fushimi Inari', 'Arashiyama Bamboo', 'Kinkaku-ji', 'Geisha District', 'Tea Ceremony'],
    categories: ['cultural', 'nature', 'romantic'],
    bestSeasons: ['spring', 'fall'],
    avgCosts: { hotel: 130, food: 35, transport: 10, activity: 15 },
    currency: 'JPY', language: 'Japanese', timezone: 'JST', rating: 4.9,
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80',
    color: '#d62828'
  },
  {
    id: 'cape-town', name: 'Cape Town', country: 'South Africa', continent: 'Africa', emoji: '🦁',
    tagline: 'Where Mountains Meet the Sea',
    description: 'Dramatic landscapes, vibrant culture, world-class wine regions, and incredible wildlife.',
    highlights: ['Table Mountain', 'Cape of Good Hope', 'Boulders Beach', 'Wine Tasting', 'Robben Island'],
    categories: ['nature', 'adventure', 'cultural'],
    bestSeasons: ['spring', 'summer'],
    avgCosts: { hotel: 100, food: 25, transport: 10, activity: 20 },
    currency: 'ZAR', language: 'English', timezone: 'SAST', rating: 4.7,
    image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?w=800&q=80',
    color: '#2d6a4f'
  },
  {
    id: 'barcelona', name: 'Barcelona', country: 'Spain', continent: 'Europe', emoji: '🎭',
    tagline: 'Gaudi\'s Masterpiece',
    description: 'Stunning Modernist architecture, Mediterranean beaches, legendary nightlife, and tapas culture.',
    highlights: ['Sagrada Família', 'Park Güell', 'La Rambla', 'Gothic Quarter', 'Barceloneta Beach'],
    categories: ['city', 'beach', 'nightlife'],
    bestSeasons: ['spring', 'summer'],
    avgCosts: { hotel: 140, food: 35, transport: 10, activity: 20 },
    currency: 'EUR', language: 'Spanish', timezone: 'CET', rating: 4.7,
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&q=80',
    color: '#f72585'
  },
  {
    id: 'machu-picchu', name: 'Machu Picchu', country: 'Peru', continent: 'South America', emoji: '🏔️',
    tagline: 'Lost City of the Incas',
    description: 'Ancient Incan citadel high in the Andes, one of the world\'s most iconic archaeological sites.',
    highlights: ['Inca Trail', 'Sun Gate', 'Huayna Picchu', 'Sacred Valley', 'Cusco'],
    categories: ['adventure', 'cultural', 'nature'],
    bestSeasons: ['spring', 'winter'],
    avgCosts: { hotel: 80, food: 20, transport: 15, activity: 30 },
    currency: 'PEN', language: 'Spanish', timezone: 'PET', rating: 4.9,
    image: 'https://images.unsplash.com/photo-1587595431973-160d0d163571?w=800&q=80',
    color: '#606c38'
  },
  {
    id: 'maldives', name: 'Maldives', country: 'Maldives', continent: 'Asia', emoji: '🐠',
    tagline: 'Paradise on Earth',
    description: 'Crystal-clear turquoise waters, overwater villas, pristine coral reefs, and ultimate tropical luxury.',
    highlights: ['Overwater Villa', 'Snorkeling', 'Dolphin Cruise', 'Underwater Restaurant', 'Sandbank Picnic'],
    categories: ['beach', 'luxury', 'romantic'],
    bestSeasons: ['winter', 'spring'],
    avgCosts: { hotel: 400, food: 80, transport: 30, activity: 50 },
    currency: 'MVR', language: 'Dhivehi', timezone: 'MVT', rating: 4.9,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80',
    color: '#0096c7'
  },
  {
    id: 'iceland', name: 'Iceland', country: 'Iceland', continent: 'Europe', emoji: '🌋',
    tagline: 'Land of Fire and Ice',
    description: 'Dramatic volcanic landscapes, Northern Lights, geothermal hot springs, and otherworldly beauty.',
    highlights: ['Northern Lights', 'Blue Lagoon', 'Golden Circle', 'Glaciers', 'Whale Watching'],
    categories: ['nature', 'adventure', 'unique'],
    bestSeasons: ['winter', 'summer'],
    avgCosts: { hotel: 200, food: 55, transport: 30, activity: 40 },
    currency: 'ISK', language: 'Icelandic', timezone: 'GMT', rating: 4.8,
    image: 'https://images.unsplash.com/photo-1520769669658-f07657f5a307?w=800&q=80',
    color: '#7209b7'
  },
  {
    id: 'sydney', name: 'Sydney', country: 'Australia', continent: 'Oceania', emoji: '🦘',
    tagline: 'Harbor City Wonder',
    description: 'Iconic harbor, golden beaches, world-class dining, and a laid-back lifestyle.',
    highlights: ['Opera House', 'Harbour Bridge', 'Bondi Beach', 'Blue Mountains', 'Darling Harbour'],
    categories: ['city', 'beach', 'nature'],
    bestSeasons: ['spring', 'summer'],
    avgCosts: { hotel: 180, food: 45, transport: 15, activity: 25 },
    currency: 'AUD', language: 'English', timezone: 'AEST', rating: 4.7,
    image: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=800&q=80',
    color: '#f77f00'
  }
];

export const continents = ['All', 'Europe', 'Asia', 'North America', 'South America', 'Africa', 'Oceania'];

export const categoryLabels = {
  city: { label: 'City', emoji: '🏙️', color: 'cyan' },
  beach: { label: 'Beach', emoji: '🏖️', color: 'amber' },
  mountain: { label: 'Mountain', emoji: '🏔️', color: 'emerald' },
  cultural: { label: 'Cultural', emoji: '🎭', color: 'purple' },
  adventure: { label: 'Adventure', emoji: '🧗', color: 'rose' },
  nature: { label: 'Nature', emoji: '🌿', color: 'emerald' },
  romantic: { label: 'Romantic', emoji: '💕', color: 'rose' },
  foodie: { label: 'Foodie', emoji: '🍜', color: 'amber' },
  nightlife: { label: 'Nightlife', emoji: '🌃', color: 'purple' },
  luxury: { label: 'Luxury', emoji: '💎', color: 'amber' },
  budget: { label: 'Budget', emoji: '💰', color: 'emerald' },
  unique: { label: 'Unique', emoji: '✨', color: 'cyan' },
};

export function getDestinationById(id) {
  return destinations.find(d => d.id === id);
}
