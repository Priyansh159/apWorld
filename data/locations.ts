export const locations = {
  "India": [
    "Himachal Pradesh",
    "Kashmir",
    "Uttarakhand",
    "Rajasthan",
    "Kerala (Munnar)",
    "Andaman & Nicobar",
    "Northeast India",
    "Goa",
    "Maharashtra"
  ],
  "Indonesia": [
    "Bali",
    "Jakarta",
    "Lombok"
  ],
  "Thailand": [
    "Bangkok",
    "Phuket",
    "Chiang Mai",
    "Pattaya"
  ],
  "Vietnam": [
    "Hanoi",
    "Ho Chi Minh City",
    "Da Nang",
    "Ha Long Bay"
  ],
  "Malaysia": [
    "Kuala Lumpur",
    "Langkawi",
    "Penang"
  ],
  "Singapore": [
    "Singapore City",
    "Sentosa Island"
  ],
  "Maldives": [
    "Male",
    "Maafushi",
    "Hulhumale"
  ],
  "United Arab Emirates": [
    "Dubai",
    "Abu Dhabi",
    "Sharjah"
  ]
};

export type Country = keyof typeof locations;
