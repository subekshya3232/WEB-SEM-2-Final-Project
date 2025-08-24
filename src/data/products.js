const products = [
  {
    id: 1,
    title: 'Tulips',
    price: 550,
    rating: 4,
    image: '/images/flower1.png',
    description:
      'Fresh pink tulips paired with baby’s breath for a soft, romantic look. Perfect for birthdays, anniversaries, and get-well wishes.',
    bullets: [
      '12 premium stems, hand-tied',
      'Light, refreshing fragrance',
      'Matte blush wrap with satin ribbon',
      'Complimentary message card included',
    ],
    specs: { Color: 'Pink', Stems: '12', Height: '35-40 cm', Care: 'Trim 1 cm; change water daily' },
  },
  {
    id: 2,
    title: 'Sunflower',
    price: 499,
    rating: 4,
    image: '/images/flower2.png',
    description:
      'Bright, cheerful sunflowers that bring instant sunshine to any room. A crowd-favorite for celebrations.',
    bullets: ['8-10 vibrant heads', 'Long-lasting vase life', 'Rustic kraft wrap', 'Perfect for congratulations'],
    specs: { Color: 'Yellow', Stems: '8-10', Height: '40-50 cm' },
  },
  {
    id: 3,
    title: 'Classic Roses',
    price: 770,
    rating: 4,
    image: '/images/flower3.png',
    description:
      'Timeless deep-red roses with eucalyptus accents. Our best-seller for romantic occasions.',
    bullets: ['18–20 premium roses', 'Rich, velvety petals', 'Gift-ready presentation', 'Message card included'],
    specs: { Color: 'Red', Stems: '18–20', Fragrance: 'Medium' },
  },
  {
    id: 4,
    title: 'White Lily',
    price: 430,
    rating: 4,
    image: '/images/flower4.png',
    description:
      'Elegant white lilies symbolizing purity and peace. Ideal for serene décor and thoughtful gifting.',
    bullets: ['5-6 stems with large blooms', 'Classic white wrap', 'Graceful, minimal look', 'Long vase life'],
    specs: { Color: 'White', Stems: '5-6', Height: '40-55 cm' },
  },
  {
    id: 5,
    title: 'Phalaenopsis Orchids',
    price: 700,
    rating: 4,
    image: '/images/flower5.png',
    description:
      'Sophisticated phalaenopsis orchids—sleek and modern. A premium choice for special milestones.',
    bullets: ['Multiple cascading blooms', 'Elegant pastel tones', 'Luxury wrap', 'Low-maintenance care'],
    specs: { Color: 'Lavender', Type: 'Phalaenopsis', Longevity: 'High (with misting)' },
  },
  {
    id: 6,
    title: 'White Roses',
    price: 720,
    rating: 4,
    image: '/images/flower6.png',
    description:
      'Pristine white roses with a soft, classic charm—perfect for formal events and heartfelt gestures.',
    bullets: ['16-18 stems', 'Crisp white tone', 'Elegant matte wrap', 'Complimentary card'],
    specs: { Color: 'White', Stems: '16-18', Fragrance: 'Light' },
  },
  {
    id: 7,
    title: "Baby's Breath",
    price: 600,
    rating: 4,
    image: '/images/flower7.png',
    description:
      'Airy, cloud-like baby’s breath for a dreamy, minimalist aesthetic. Lovely as a standalone bouquet.',
    bullets: ['Fluffy, full bunch', 'Minimalist look', 'Pairs well with any décor', 'Long vase life'],
    specs: { Color: 'White', Style: 'Minimal', Volume: 'Full bunch' },
  },
  {
    id: 8,
    title: 'Pink Daisy',
    price: 490,
    rating: 4,
    image: '/images/flower8.png',
    description:
      'Playful pink daisies that brighten the day. A fun, cheerful bouquet for any occasion.',
    bullets: ['12-14 stems', 'Soft pink hue', 'Everyday, happy vibes', 'Gift-ready wrap'],
    specs: { Color: 'Pink', Stems: '12-14', Mood: 'Cheerful' },
  },
]

export default products