export interface Destination {
  id: string;
  name: string;
  category: 'domestic' | 'international';
  description: string;
  highlights: string[];
  image: string;
  videoUrl: string;
  bestTime: string;
  duration: string;
}

export const destinations: Destination[] = [
  // Domestic Destinations
  {
    id: 'himachal',
    name: 'Himachal Pradesh',
    category: 'domestic',
    description: 'Majestic mountains meet vibrant valleys in this Himalayan paradise. Experience pristine nature, adventure sports, and warm hospitality in the Land of Gods.',
    highlights: ['Shimla Old Town', 'Kasol & Parvati Valley', 'Manali Adventure', 'Solang Valley', 'Rohtang Pass'],
    image: '/images/himachal.png',
    videoUrl: 'https://videos.pexels.com/video-files/26221280/12000476_1080_1920_60fps.mp4',
    bestTime: 'March to June, September to November',
    duration: '5-7 Days',
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    category: 'domestic',
    description: 'The jewel of India with breathtaking landscapes, serene lakes, and snow-capped peaks. Immerse yourself in paradise on earth with our curated experiences.',
    highlights: ['Dal Lake Houseboats', 'Gulmarg Skiing', 'Pahalgam Valley Trek', 'Mughal Gardens', 'Sonmarg Meadows'],
    image: '/images/kashmir.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/3738376/3738376-hd_1920_1080_25fps.mp4',
    bestTime: 'April to October',
    duration: '6-8 Days',
  },
  {
    id: 'uttarakhand',
    name: 'Uttarakhand',
    category: 'domestic',
    description: 'Home to pristine temples, adventure trails, and tranquil hill stations. Discover the spiritual essence and natural beauty of the Himalayas.',
    highlights: ['Rishikesh Yoga', 'Auli Skiing', 'Chopta Meadows', 'Nainital Lake', 'Kheerganga Trek'],
    image: '/images/uttarakhand.png',
    videoUrl: 'https://videos.pexels.com/video-files/3380519/3380519-hd_1920_1080_30fps.mp4',
    bestTime: 'September to November, March to May',
    duration: '4-6 Days',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    category: 'domestic',
    description: 'Golden deserts, magnificent forts, and vibrant culture await. Experience the royal heritage and colorful traditions of the land of kings.',
    highlights: ['Jaipur Pink City', 'Jodhpur Fort', 'Jaisalmer Desert Safari', 'Udaipur Palace', 'Pushkar Fair'],
    image: '/images/rajasthan.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/4722878/4722878-hd_1920_1080_30fps.mp4',
    bestTime: 'October to March',
    duration: '7-10 Days',
  },
  {
    id: 'munnar',
    name: 'Munnar',
    category: 'domestic',
    description: 'Lush tea plantations, misty mountains, and serene valleys create a perfect retreat. Explore the scenic beauty of Kerala\'s crown jewel.',
    highlights: ['Tea Plantation Tours', 'Top Station Trek', 'Mattupetty Lake', 'Kundala Lake', 'Eravikulam National Park'],
    image: '/images/munnar.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/5729143/5729143-hd_1920_1080_30fps.mp4',
    bestTime: 'October to May',
    duration: '3-4 Days',
  },
  {
    id: 'andaman',
    name: 'Andaman & Nicobar',
    category: 'domestic',
    description: 'Tropical paradise with pristine beaches, crystal-clear waters, and vibrant marine life. Perfect for beach lovers and adventure seekers.',
    highlights: ['Radhanagar Beach', 'Cellular Jail', 'Scuba Diving', 'Elephant Beach', 'Havelock Island'],
    image: '/images/andaman.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/7169099/7169099-hd_1920_1080_30fps.mp4',
    bestTime: 'November to May',
    duration: '5-7 Days',
  },
  {
    id: 'northeast',
    name: 'Northeast India',
    category: 'domestic',
    description: 'Hidden gems with diverse cultures, pristine landscapes, and warm-hearted people. Discover the untouched beauty of India\'s northeast.',
    highlights: ['Meghalaya Waterfalls', 'Assam Tea Gardens', 'Manipur Lakes', 'Mizoram Mountains', 'Arunachal Pradesh'],
    image: '/images/northeast.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/1993773/1993773-hd_1920_1080_30fps.mp4',
    bestTime: 'October to March',
    duration: '8-10 Days',
  },

  // International Destinations
  {
    id: 'bali',
    name: 'Bali',
    category: 'international',
    description: 'Indonesian island paradise with stunning beaches, ancient temples, and lush rice terraces. Experience tropical bliss and spiritual tranquility.',
    highlights: ['Ubud Rice Terraces', 'Tanah Lot Temple', 'Nusa Penida Beach', 'Mount Batur Sunrise', 'Seminyak Beach'],
    image: '/images/bali.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/1448735/1448735-hd_1920_1080_25fps.mp4',
    bestTime: 'April to October',
    duration: '5-7 Days',
  },
  {
    id: 'thailand',
    name: 'Thailand',
    category: 'international',
    description: 'Land of smiles with vibrant cities, ancient temples, and tropical islands. Discover Buddhist culture, street food, and island paradise.',
    highlights: ['Bangkok Grand Palace', 'Chiang Mai Temples', 'Phuket Beaches', 'Pattaya Nightlife', 'Krabi Island Hopping'],
    image: '/images/thailand.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/6669486/6669486-hd_1920_1080_30fps.mp4',
    bestTime: 'November to February',
    duration: '7-10 Days',
  },
  {
    id: 'vietnam',
    name: 'Vietnam',
    category: 'international',
    description: 'Historic charm meets modern energy in this Southeast Asian gem. Explore from bustling Hanoi to stunning Ha Long Bay.',
    highlights: ['Ha Long Bay Cruise', 'Hanoi Old Town', 'Sapa Mountain Trek', 'Hoi An Ancient Town', 'Ho Chi Minh City'],
    image: '/images/vietnam.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/8192949/8192949-hd_1920_1080_30fps.mp4',
    bestTime: 'October to April',
    duration: '8-10 Days',
  },
  {
    id: 'malaysia',
    name: 'Malaysia',
    category: 'international',
    description: 'Modern cities blend with natural wonders in this diverse nation. From Kuala Lumpur skyscrapers to rainforest adventures.',
    highlights: ['Petronas Twin Towers', 'Langkawi Island', 'Kuala Lumpur Street Food', 'Taman Negara Trek', 'Genting Highland'],
    image: '/images/malaysia.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/4626325/4626325-hd_1920_1080_30fps.mp4',
    bestTime: 'June to August',
    duration: '5-7 Days',
  },
  {
    id: 'singapore',
    name: 'Singapore',
    category: 'international',
    description: 'Modern metropolis meets garden city charm. Experience futuristic architecture, multicultural cuisine, and pristine parks.',
    highlights: ['Marina Bay Sands', 'Gardens by the Bay', 'Sentosa Island', 'Singapore Botanic Gardens', 'Arab Street Culture'],
    image: '/images/singapore.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/4600971/4600971-hd_1920_1080_30fps.mp4',
    bestTime: 'February to April, July to September',
    duration: '3-4 Days',
  },
];
