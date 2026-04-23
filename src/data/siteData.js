export const cafeMenu = [
  {
    category: 'Breakfast & Light Bites',
    items: [
      { name: 'Saltfish & Olive Flatbread', description: 'Warm flatbread with saltfish, olives, herbs and citrus.', price: '£7.50' },
      { name: 'Plantain & Labneh Toast', description: 'Sweet plantain, whipped labneh, honey and toasted seeds.', price: '£6.50' },
      { name: 'Spiced Chickpea Patties', description: 'Crisp patties with pepper sauce and cooling yoghurt dip.', price: '£5.50' },
    ],
  },
  {
    category: 'Lunch',
    items: [
      { name: 'Jerk Chicken Rice Bowl', description: 'Fragrant rice, jerk chicken, pickles, olives and salad.', price: '£11.50' },
      { name: 'Harissa Fish Plate', description: 'Harissa baked fish with couscous, roasted peppers and herbs.', price: '£12.50' },
      { name: 'Carab Veg Stew', description: 'Slow-cooked vegetables, allspice, tomato and warm flatbread.', price: '£9.50' },
    ],
  },
  {
    category: 'Drinks & Sweet Things',
    items: [
      { name: 'Sorrel Iced Tea', description: 'Bright, floral and lightly spiced.', price: '£3.50' },
      { name: 'Mint Lemon Cooler', description: 'Fresh lemon, mint and sparkling water.', price: '£3.50' },
      { name: 'Date & Coconut Cake', description: 'Soft loaf cake with warm spice.', price: '£4.25' },
    ],
  },
];

export const cateringPackages = [
  {
    name: 'Essential',
    price: '£15',
    per: 'per head',
    minimum: 'Minimum 15 guests',
    description: 'A simple, generous spread for community gatherings, meetings and casual celebrations.',
    includes: ['1 main', '2 sides', '1 salad', 'Disposable serving setup'],
  },
  {
    name: 'Signature',
    price: '£22',
    per: 'per head',
    minimum: 'Minimum 20 guests',
    description: 'A balanced Carab menu blending Caribbean warmth and Arabic depth.',
    includes: ['2 mains', '3 sides', '2 salads', 'Sauces & garnishes'],
  },
  {
    name: 'Celebration',
    price: '£30',
    per: 'per head',
    minimum: 'Minimum 30 guests',
    description: 'A fuller experience for weddings, launches, parties and larger special events.',
    includes: ['3 mains', '4 sides', 'Canapés or dessert', 'Styled buffet setup'],
  },
];

export const contactDetails = {
  email: 'cateringcarab@gmail.com',
  phone: '07944 158 624',
  address: ['Brunel Happy Hub', 'Brunel Estate, Westbourne Park Road', 'London W2 5UZ'],
};
