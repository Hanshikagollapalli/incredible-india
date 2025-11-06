// Searchable content across the website
export interface SearchItem {
  title: string;
  description: string;
  category: "monument" | "culture" | "festival" | "page";
  url: string;
  image?: string;
}

export const searchData: SearchItem[] = [
  // Monuments
  {
    title: "Taj Mahal",
    description: "Ivory-white marble mausoleum in Agra, UNESCO World Heritage Site",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523",
  },
  {
    title: "Qutub Minar",
    description: "73-meter tall minaret in Delhi, tallest brick minaret in the world",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1587474260584-136574528ed5",
  },
  {
    title: "Charminar",
    description: "Monument and mosque with four grand arches in Hyderabad",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1585160728677-80b0cbcd9372",
  },
  {
    title: "Hampi",
    description: "Ancient village featuring ruins of Vijayanagara Empire in Karnataka",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1604130776029-bcd063fa0ff6",
  },
  {
    title: "Red Fort",
    description: "Historic fort built by Mughal Emperor Shah Jahan in Delhi",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41",
  },
  {
    title: "Konark Sun Temple",
    description: "13th-century Sun Temple designed as a massive chariot in Odisha",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716",
  },
  {
    title: "Gateway of India",
    description: "Arch-monument built in 1924 in Mumbai overlooking Arabian Sea",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1566552881560-0be862a7c445",
  },
  {
    title: "Ajanta & Ellora Caves",
    description: "Rock-cut Buddhist, Hindu, and Jain cave temples in Maharashtra",
    category: "monument",
    url: "/heritage",
    image: "https://images.unsplash.com/photo-1609920658906-8223bd289001",
  },

  // Culture - Dances
  {
    title: "Bharatanatyam",
    description: "Ancient Tamil Nadu dance form expressing Hindu religious themes",
    category: "culture",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1610632616087-ccaa6203fdf6",
  },
  {
    title: "Kathak",
    description: "North Indian classical dance known for storytelling and rhythmic footwork",
    category: "culture",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1567982810073-0753b20efeb9",
  },
  {
    title: "Odissi",
    description: "Classical dance from Odisha with fluid movements and sculptural poses",
    category: "culture",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3",
  },

  // Festivals
  {
    title: "Diwali",
    description: "Festival of lights celebrating victory of light over darkness",
    category: "festival",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1605979399824-1d8b3a6ad9a0",
  },
  {
    title: "Holi",
    description: "Colorful spring festival celebrating love with colored powders",
    category: "festival",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1583225214464-9296029427aa",
  },
  {
    title: "Navratri",
    description: "Nine-night festival honoring Goddess Durga with traditional dances",
    category: "festival",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07",
  },

  // Culture - Arts
  {
    title: "Yoga",
    description: "Ancient practice of physical, mental, and spiritual disciplines",
    category: "culture",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
  },
  {
    title: "Classical Music",
    description: "Rich tradition of Hindustani and Carnatic music",
    category: "culture",
    url: "/culture",
    image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629",
  },

  // Pages
  {
    title: "Home",
    description: "Discover India's rich cultural heritage and monuments",
    category: "page",
    url: "/",
  },
  {
    title: "Culture & Traditions",
    description: "Explore Indian dances, festivals, music, and languages",
    category: "page",
    url: "/culture",
  },
  {
    title: "Heritage & Monuments",
    description: "Famous monuments and UNESCO World Heritage Sites",
    category: "page",
    url: "/heritage",
  },
  {
    title: "Gallery",
    description: "Photo gallery of monuments and cultural festivals",
    category: "page",
    url: "/gallery",
  },
  {
    title: "About India",
    description: "Historical timeline and diversity information",
    category: "page",
    url: "/about",
  },
  {
    title: "Contact",
    description: "Get in touch with us",
    category: "page",
    url: "/contact",
  },
];
