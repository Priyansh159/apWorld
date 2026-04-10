export interface Testimonial {
  id: string;
  name: string;
  location: string;
  image: string;
  portraitImage: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Manish Goswami",
    location: "Jaipur, Rajasthan",
    image: "/images/customer1Profile.jpeg",
    portraitImage: "/images/customer1.jpeg",
    rating: 5,
    text: "Our trip to Bali was absolutely magical. The itinerary was perfectly balanced between sightseeing and relaxation. The team handled every detail flawlessly. Highly recommend their premium packages!",
  },
  {
    id: "2",
    name: "Simranpreet Singh",
    location: "Delhi, India",
    image: "/images/customer2Profile.jpeg",
    portraitImage: "/images/customer2.jpeg",
    rating: 5,
    text: "Had an incredible time in Bali! The itinerary was perfectly curated, giving us the right mix of adventure and relaxation. Every detail was taken care of, and the whole journey felt seamless. Would definitely book again!",
  },
];
