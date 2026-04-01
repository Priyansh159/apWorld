export interface TourismVideo {
  id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnail: string;
  category: string;
}

export const tourismVideos: TourismVideo[] = [
  {
    id: 'video-1',
    title: 'Mountain Trekking Adventures',
    description: 'Explore breathtaking mountain trails across the Himalayas with expert guides.',
    videoUrl: 'https://videos.pexels.com/video-files/14819906/14819906-hd_1920_1080_30fps.mp4',
    thumbnail: '/images/mountain-trek.jpg',
    category: 'Adventure',
  },
  {
    id: 'video-2',
    title: 'Beach Paradise Getaway',
    description: 'Experience the tranquility of pristine beaches with crystal-clear waters.',
    videoUrl: 'https://videos.pexels.com/video-files/7173206/7173206-hd_1920_1080_30fps.mp4',
    thumbnail: '/images/beach.jpg',
    category: 'Beaches',
  },
  {
    id: 'video-3',
    title: 'Cultural Heritage Journey',
    description: 'Immerse yourself in ancient temples and cultural landmarks of Asia.',
    videoUrl: 'https://videos.pexels.com/video-files/6669382/6669382-hd_1920_1080_30fps.mp4',
    thumbnail: '/images/culture.jpg',
    category: 'Culture',
  },
  {
    id: 'video-4',
    title: 'Scenic Landscape Expedition',
    description: 'Witness stunning sunrises and golden hour moments across diverse landscapes.',
    videoUrl: 'https://videos.pexels.com/video-files/4599066/4599066-hd_1920_1080_30fps.mp4',
    thumbnail: '/images/landscape.jpg',
    category: 'Scenic',
  },
  {
    id: 'video-5',
    title: 'Wildlife Safari Experience',
    description: 'Get up close with exotic wildlife in their natural habitats.',
    videoUrl: 'https://videos.pexels.com/video-files/5643789/5643789-hd_1920_1080_30fps.mp4',
    thumbnail: '/images/wildlife.jpg',
    category: 'Wildlife',
  },
  {
    id: 'video-6',
    title: 'Urban Exploration Tour',
    description: 'Discover vibrant cities with modern architecture and local cuisine.',
    videoUrl: 'https://videos.pexels.com/video-files/5626060/5626060-hd_1920_1080_30fps.mp4',
    thumbnail: '/images/urban.jpg',
    category: 'City',
  },
];
