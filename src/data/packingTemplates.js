export const packingTemplates = {
  beach: {
    label: '🏖️ Beach Essentials',
    items: [
      { category: 'Clothing', items: ['Swimsuit (x2)', 'Cover-up / Sarong', 'Light shorts (x3)', 'Tank tops (x4)', 'Sandals', 'Flip flops', 'Sun hat', 'Light evening outfit'] },
      { category: 'Toiletries', items: ['Sunscreen SPF 50+', 'After-sun lotion', 'Insect repellent', 'Waterproof makeup', 'Lip balm with SPF'] },
      { category: 'Gear', items: ['Snorkel & mask', 'Beach towel', 'Waterproof phone pouch', 'Sunglasses', 'Reusable water bottle'] },
      { category: 'Tech', items: ['Camera', 'Portable charger', 'Universal adapter', 'Waterproof speaker'] },
    ],
  },
  city: {
    label: '🏙️ City Explorer',
    items: [
      { category: 'Clothing', items: ['Comfortable walking shoes', 'Smart casual outfit (x2)', 'Jeans / trousers (x2)', 'T-shirts (x4)', 'Light jacket', 'Umbrella', 'Scarf / accessory'] },
      { category: 'Toiletries', items: ['Travel-size toiletries kit', 'Hand sanitizer', 'Face moisturizer', 'Deodorant'] },
      { category: 'Gear', items: ['Daypack / backpack', 'City map / guidebook', 'Sunglasses', 'Reusable water bottle', 'Foldable tote bag'] },
      { category: 'Tech', items: ['Smartphone + charger', 'Camera', 'Portable charger', 'Universal adapter', 'Earbuds / headphones'] },
    ],
  },
  mountain: {
    label: '🏔️ Mountain Adventure',
    items: [
      { category: 'Clothing', items: ['Hiking boots', 'Moisture-wicking base layers (x3)', 'Fleece jacket', 'Waterproof shell jacket', 'Hiking pants (x2)', 'Warm hat & gloves', 'Wool socks (x4)', 'Down vest'] },
      { category: 'Toiletries', items: ['Sunscreen', 'Lip balm', 'Blister pads', 'Hand warmers', 'First aid kit'] },
      { category: 'Gear', items: ['Hiking backpack', 'Trekking poles', 'Headlamp', 'Water bottle / hydration pack', 'Trail snacks', 'Map & compass'] },
      { category: 'Tech', items: ['GPS device / phone', 'Portable charger (high capacity)', 'Camera', 'Emergency whistle'] },
    ],
  },
  adventure: {
    label: '🧗 Adventure Trip',
    items: [
      { category: 'Clothing', items: ['Quick-dry clothing (x4)', 'Sturdy shoes / boots', 'Swimsuit', 'Rain jacket', 'Convertible pants (x2)', 'Sports bra / base layer (x3)', 'Baseball cap'] },
      { category: 'Toiletries', items: ['Sunscreen', 'Insect repellent', 'First aid kit', 'Biodegradable soap', 'Quick-dry towel'] },
      { category: 'Gear', items: ['Action camera', 'Dry bag', 'Multi-tool', 'Headlamp', 'Carabiners', 'Paracord', 'Reusable water bottle'] },
      { category: 'Tech', items: ['Rugged phone case', 'Portable solar charger', 'GPS watch', 'Waterproof camera'] },
    ],
  },
  luxury: {
    label: '💎 Luxury Travel',
    items: [
      { category: 'Clothing', items: ['Elegant dinner outfit (x2)', 'Designer swimwear', 'Resort wear (x3)', 'Fine leather shoes', 'Silk sleepwear', 'Statement accessories', 'Cashmere wrap'] },
      { category: 'Toiletries', items: ['Premium skincare set', 'Perfume / cologne', 'Hair styling products', 'Luxury sunscreen', 'Sheet masks'] },
      { category: 'Gear', items: ['Designer sunglasses', 'Leather travel wallet', 'Silk eye mask', 'Cashmere travel blanket', 'Premium luggage tag'] },
      { category: 'Tech', items: ['Noise-canceling headphones', 'Tablet / e-reader', 'Premium portable charger', 'Travel steamer'] },
    ],
  },
};

export const universalItems = [
  { category: 'Documents', items: ['Passport', 'Travel insurance docs', 'Flight tickets / booking confirmations', 'Hotel reservations', 'Emergency contact list', 'Copies of important documents'] },
  { category: 'Money', items: ['Credit / debit cards', 'Local currency cash', 'Money belt / secure wallet'] },
  { category: 'Health', items: ['Prescription medications', 'Basic first aid', 'Face masks', 'Hand sanitizer', 'Vitamins'] },
];

export function getPackingList(tripCategories = []) {
  const lists = new Map();
  // Add universal items first
  universalItems.forEach(cat => {
    lists.set(cat.category, [...cat.items]);
  });
  // Add category-specific items
  const templateKeys = [];
  if (tripCategories.some(c => ['beach', 'romantic'].includes(c))) templateKeys.push('beach');
  if (tripCategories.some(c => ['city', 'cultural', 'foodie', 'nightlife'].includes(c))) templateKeys.push('city');
  if (tripCategories.some(c => ['mountain', 'nature'].includes(c))) templateKeys.push('mountain');
  if (tripCategories.some(c => ['adventure'].includes(c))) templateKeys.push('adventure');
  if (tripCategories.some(c => ['luxury'].includes(c))) templateKeys.push('luxury');
  if (templateKeys.length === 0) templateKeys.push('city');

  templateKeys.forEach(key => {
    const template = packingTemplates[key];
    if (template) {
      template.items.forEach(cat => {
        const existing = lists.get(cat.category) || [];
        cat.items.forEach(item => {
          if (!existing.includes(item)) existing.push(item);
        });
        lists.set(cat.category, existing);
      });
    }
  });

  return Array.from(lists.entries()).map(([category, items]) => ({
    category,
    items: items.map((name, idx) => ({ id: `${category}-${idx}`, name, packed: false })),
  }));
}
