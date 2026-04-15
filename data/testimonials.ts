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
  {
    id: "3",
    name: "Bhoomika Kodathalu",
    location: "Bangalore, Karnataka",
    image: "/images/customer3Profile.jpeg",
    portraitImage: "/images/customer3.jpeg",
    rating: 5,
    text: "We recently traveled to Thailand and Bali and had a wonderful, hassle-free experience. Everything was well organized, and special thanks to Aman for his constant support and availability throughout the trip. Both trips were beautifully planned and truly enjoyable.",
  },
  {
    id: "4",
    name: "Bindushree",
    location: "Bangalore, Karnataka",
    image: "/images/customer4Profile.jpeg",
    portraitImage: "/images/customer4.jpeg",
    rating: 4,
    text: "We traveled with our mother and had an amazing, well-planned trip. We felt safe, enjoyed all the activities, and created wonderful memories. Highly recommended!",
  },
  {
    id: "5",
    name: "Parameswaran Venu Gopal",
    location: "Kochi, Kerala",
    image: "/images/customer5Profile.jpeg",
    portraitImage: "/images/customer5.jpeg",
    rating: 5,
    text: "The trip organized for us was excellent. The hotel was centrally located, the food was great, and all services were top-notch for the price. We found it to be the best deal compared to others—thank you for everything!",
  },
  {
    id: "6",
    name: "Akshay Bandal",
    location: "Pune, Maharashtra",
    image: "/images/customer6Profile.jpeg",
    portraitImage: "/images/customer6.jpeg",
    rating: 5,
    text: "We went on our honeymoon to Malaysia and Singapore, and it was an amazing experience. Everything was well-managed, with great hotels and timely transfers. Aman was very supportive throughout. Highly recommended for a premium experience at an affordable price!",
  },
  {
    id: "7",
    name: "Bipul Tiwari",
    location: "Mumbai, Maharashtra",
    image: "/images/customer7Profile.jpeg",
    portraitImage: "/images/customer7.jpeg",
    rating: 4,
    text: "I traveled to Malaysia with my wife and child, and despite a last-minute booking, everything was managed perfectly. The trip was smooth, with great support including visa assistance. Would definitely travel with them again!",
  },
];
