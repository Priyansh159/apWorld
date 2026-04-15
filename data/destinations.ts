export interface Exploration {
  name: string;
  description: string;
}

export interface Destination {
  id: string;
  name: string;
  category: 'domestic' | 'international';
  description: string;
  highlights: string[];
  explorations: Exploration[];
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
    explorations: [
      { name: 'Shimla', description: 'The summer capital of British India, offering colonial architecture and beautiful ridge walks.' },
      { name: 'Manali & Solang Valley', description: 'A hub for adventure activities like paragliding, skiing, and trekking in the lush valleys.' },
      { name: 'Kasol & Parvati Valley', description: 'A serene escape known for its cafes, Israeli culture, and the famous Kheerganga trek.' }
    ],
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
    explorations: [
      { name: 'Srinagar & Dal Lake', description: 'Experience the iconic shikara rides and stay in luxurious houseboats surrounded by scenic mountains.' },
      { name: 'Gulmarg', description: 'The meadow of flowers that transforms into a premier skiing destination in winter.' },
      { name: 'Pahalgam', description: 'A picturesque town known for its vast valleys, rivers, and as the starting point of the Amarnath Yatra.' }
    ],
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
    explorations: [
      { name: 'Rishikesh', description: 'The yoga capital of the world, offering spiritual retreats and thrilling white-water rafting.' },
      { name: 'Auli', description: 'A premier ski resort destination with breathtaking panoramic views of the Nanda Devi peak.' },
      { name: 'Nainital', description: 'A charming hill station set around a mango-shaped lake, perfect for boating and romantic walks.' }
    ],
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
    explorations: [
      { name: 'Jaipur', description: 'The Pink City, featuring the magnificent Amber Fort, Hawa Mahal, and bustling colorful bazaars.' },
      { name: 'Udaipur', description: 'The city of lakes and palaces, offering romantic boat rides on Lake Pichola and grand royal architecture.' },
      { name: 'Jaisalmer', description: 'The Golden City, known for its stunning desert safaris, camel rides, and the majestic living Jaisalmer Fort.' }
    ],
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
    explorations: [
      { name: 'Tea Plantations', description: 'Vast, manicured tea estates offering guided tours and fresh tea tasting experiences.' },
      { name: 'Eravikulam National Park', description: 'Home to the endangered Nilgiri Tahr and the blooming of Neelakurinji flowers.' },
      { name: 'Mattupetty Dam & Lake', description: 'A scenic spot for speedboat rides and peaceful picnics surrounded by green hills.' }
    ],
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
    explorations: [
      { name: 'Havelock Island', description: 'Home to the pristine Radhanagar Beach and world-class scuba diving spots.' },
      { name: 'Cellular Jail', description: 'A historical monument in Port Blair offering moving light and sound shows about India\'s freedom struggle.' },
      { name: 'Ross Island', description: 'Explore the atmospheric ruins of what was once the administrative headquarters of the British.' }
    ],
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
    explorations: [
      { name: 'Meghalaya', description: 'Discover the fascinating double-decker living root bridges and dramatic waterfalls in Cherrapunji and Shillong.' },
      { name: 'Assam', description: 'Take a safari in Kaziranga National Park to spot the rare one-horned rhinoceros amidst vast tea gardens.' },
      { name: 'Sikkim', description: 'Explore pristine high-altitude lakes, ancient Buddhist monasteries, and stunning views of Mount Kanchenjunga.' }
    ],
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
    explorations: [
      { name: 'Ubud', description: 'The cultural heart of Bali, known for its lush rice terraces, traditional crafts, and the sacred Monkey Forest.' },
      { name: 'Nusa Penida', description: 'A rugged island offering dramatic coastal cliffs and famous viewpoints like Kelingking Beach.' },
      { name: 'Seminyak', description: 'An upscale beach resort area with trendy beach clubs, chic boutiques, and stunning sunsets.' }
    ],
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
    explorations: [
      { name: 'Bangkok', description: 'A bustling metropolis featuring the ornate Grand Palace, floating markets, and vibrant street food culture.' },
      { name: 'Chiang Mai', description: 'A serene mountainous city known for hundreds of ancient Buddhist temples and ethical elephant sanctuaries.' },
      { name: 'Phuket & Krabi', description: 'Famous for spectacular limestone karsts, crystal-clear waters, and energetic island nightlife.' }
    ],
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
    explorations: [
      { name: 'Ha Long Bay', description: 'Cruise through thousands of towering limestone islands topped with rainforests in emerald waters.' },
      { name: 'Hoi An', description: 'A beautifully preserved Ancient Town illuminated by colorful silk lanterns and famous for custom tailors.' },
      { name: 'Ho Chi Minh City', description: 'A dynamic city where historic French colonial architecture meets modern skyscrapers and rich history.' }
    ],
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
    explorations: [
      { name: 'Kuala Lumpur', description: 'The vibrant capital featuring the iconic Petronas Twin Towers, Batu Caves, and bustling markets.' },
      { name: 'Penang', description: 'A UNESCO World Heritage site celebrated for its incredible street food and historical street art in George Town.' },
      { name: 'Langkawi', description: 'An archipelago of 99 islands offering duty-free shopping, pristine beaches, and the exciting SkyBridge cableride.' }
    ],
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
    explorations: [
      { name: 'Marina Bay Sands & Gardens', description: 'Futuristic architecture featuring supertrees, cloud forests, and a stunning infinity pool.' },
      { name: 'Sentosa Island', description: 'A resort island offering Universal Studios, massive aquariums, and pristine artificially created beaches.' },
      { name: 'Cultural Enclaves', description: 'Explore the vibrant streets, incredible food, and rich heritage of Chinatown, Little India, and Kampong Glam.' }
    ],
    image: '/images/singapore.jpg',
    videoUrl: 'https://videos.pexels.com/video-files/4600971/4600971-hd_1920_1080_30fps.mp4',
    bestTime: 'February to April, July to September',
    duration: '3-4 Days',
  },
];
