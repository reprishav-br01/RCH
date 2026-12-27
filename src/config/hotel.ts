export const hotelSettings = {
  name: 'Royal Chandra Hotels',
  shortName: 'Royal Chandra Hotels',
  phoneDisplay: '+91 92292 05861',
  phoneHref: '+919229205861',
  whatsappNumber: '919229205861',
  address: 'Veer Kunwar Singh Chowk, Nalapar, Rajeev Nagar, Keshri Nagar, Patna, Bihar, 800024, India',
  mapsSearchUrl: 'https://www.google.com/maps/search/?api=1&query=Royal+Chandra+Hotels%2C+Veer+Kunwar+Singh+Chowk%2C+Rajeev+Nagar%2C+Patna%2C+Bihar+800024',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Royal+Chandra+Hotels%2C+Veer+Kunwar+Singh+Chowk%2C+Rajeev+Nagar%2C+Patna%2C+Bihar+800024&output=embed',
  instagramUrl: 'ADD_OFFICIAL_INSTAGRAM_URL',
  googleBusinessProfileUrl: 'ADD_GOOGLE_BUSINESS_PROFILE_URL',
  googleReviewUrl: 'ADD_GOOGLE_REVIEW_URL',
  logo: '/Screenshot_20261225_172159_WhatsApp[1].jpg',
};

export const imageLibrary = {
  hero: {
    src: 'https://images.pexels.com/photos/33803739/pexels-photo-33803739.jpeg?auto=compress&cs=tinysrgb&w=1800',
    alt: 'Editorial hotel lobby with Indian heritage details and a warm, welcoming atmosphere',
  },
  rooms: {
    src: 'https://images.pexels.com/photos/28247932/pexels-photo-28247932.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Editorial luxury hotel room with soft lighting and refined furnishings',
  },
  twinRoom: {
    src: 'https://images.pexels.com/photos/6466490/pexels-photo-6466490.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Editorial hotel room being prepared with thoughtful details',
  },
  suite: {
    src: 'https://images.pexels.com/photos/3652784/pexels-photo-3652784.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Editorial regal hotel interior with classic gold detailing',
  },
  restaurant: {
    src: 'https://images.pexels.com/photos/37968303/pexels-photo-37968303.jpeg?auto=compress&cs=tinysrgb&w=1600',
    alt: 'Editorial restaurant table setting with warm candlelight and elegant tableware',
  },
  restaurantRoom: {
    src: 'https://images.pexels.com/photos/32568165/pexels-photo-32568165.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Editorial restaurant dining room with warm lighting and natural details',
  },
  banquet: {
    src: 'https://images.pexels.com/photos/12688995/pexels-photo-12688995.jpeg?auto=compress&cs=tinysrgb&w=1800',
    alt: 'Editorial banquet hall arranged with elegant tables and floral details',
  },
  banquetTwo: {
    src: 'https://images.pexels.com/photos/4717526/pexels-photo-4717526.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Editorial banquet hall prepared for a grand celebration',
  },
  corridor: {
    src: 'https://images.pexels.com/photos/33803745/pexels-photo-33803745.jpeg?auto=compress&cs=tinysrgb&w=1400',
    alt: 'Editorial heritage hotel corridor with rich green and antique details',
  },
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'Rooms', href: '/rooms' },
  { label: 'Banquet', href: '/banquet' },
  { label: 'Restaurant', href: '/restaurant' },
  { label: 'About Us', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

export const roomCategories = [
  {
    name: 'Deluxe Room',
    eyebrow: 'A restful retreat',
    description: 'Enjoy a comfortable and relaxing stay in our Deluxe Room, thoughtfully presented with essential guest amenities.',
    image: imageLibrary.rooms,
    amenities: ['Comfortable stay', 'Essential guest amenities', 'Warm, welcoming interiors'],
  },
  {
    name: 'Deluxe Twin Room',
    eyebrow: 'Stay together, your way',
    description: 'An inviting twin-bed accommodation option for guests who prefer separate sleeping arrangements.',
    image: imageLibrary.twinRoom,
    amenities: ['Twin sleeping arrangement', 'Comfortable stay', 'Essential guest amenities'],
  },
  {
    name: 'Executive Room',
    eyebrow: 'A considered stay',
    description: 'Experience a comfortable accommodation option with an elegant atmosphere and convenient in-room facilities.',
    image: imageLibrary.suite,
    amenities: ['Elegant atmosphere', 'Convenient in-room facilities', 'Comfortable stay'],
  },
];

export const menuCategories = [
  { name: 'Starters', description: 'A thoughtful beginning to your table', image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Soups', description: 'Warm, comforting bowls', image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'North Indian', description: 'Classic flavours, beautifully served', image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Vegetarian Specialities', description: 'A generous table for every palate', image: 'https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Non Vegetarian Specialities', description: 'Rich, considered preparations', image: 'https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Chinese', description: 'Familiar favourites with character', image: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Biryani & Rice', description: 'Fragrant centrepieces for the table', image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Breads', description: 'The perfect companion', image: 'https://images.pexels.com/photos/6605214/pexels-photo-6605214.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Desserts', description: 'A sweet finish', image: 'https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=1000' },
  { name: 'Beverages', description: 'Refreshments for every occasion', image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1000' },
];

export const galleryItems = [
  { category: 'Hotel Exterior', label: 'A warm welcome', image: imageLibrary.corridor },
  { category: 'Reception & Lobby', label: 'First impressions', image: imageLibrary.hero },
  { category: 'Rooms', label: 'Quietly comfortable', image: imageLibrary.rooms },
  { category: 'Rooms', label: 'Thoughtful details', image: imageLibrary.twinRoom },
  { category: 'Restaurant', label: 'An evening at the table', image: imageLibrary.restaurant },
  { category: 'Food & Dining', label: 'Made for lingering', image: menuCategories[2].image ? { src: menuCategories[2].image, alt: 'Editorial Indian cuisine served at a restaurant table' } : imageLibrary.restaurantRoom },
  { category: 'Banquet & Events', label: 'Moments to remember', image: imageLibrary.banquet },
  { category: 'Banquet & Events', label: 'Celebrate beautifully', image: imageLibrary.banquetTwo },
];
