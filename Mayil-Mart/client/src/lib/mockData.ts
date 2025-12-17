// Imports for generated images
import trackPantImg from "@assets/generated_images/men's_track_pant_fashion_shot.png";
import sleevelessImg from "@assets/generated_images/men's_sleeveless_t-shirt_fashion_shot.png";
import kidNightDressImg from "@assets/generated_images/kids_girl_night_dress_fashion_shot.png";
import kidMidiImg from "@assets/generated_images/kids_midi_dress_fashion_shot.png";
import kidSocksImg from "@assets/generated_images/kids_socks_product_shot.png";
import jeansImg from "@assets/generated_images/men's_denim_jeans_fashion_shot.png";
import formalShirtImg from "@assets/generated_images/men's_formal_shirt_fashion_shot.png";
import kidBoyFestiveImg from "@assets/generated_images/kids_boys_festive_wear_fashion_shot.png";
import kidGirlFrockImg from "@assets/generated_images/kids_girls_party_frock_fashion_shot.png";

import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data
export const products = [
  // MEN'S COLLECTION
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    price: 2499,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1000&auto=format&fit=crop",
    description: "Breathable pure linen shirt in natural beige. Perfect for summer.",
    sizes: ["S", "M", "L", "XL"],
    stock: 20
  },
  {
    id: 2,
    name: "Premium Cotton T-Shirt",
    category: "Men",
    price: 899,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop",
    description: "High-quality cotton t-shirt for everyday wear. Durable and soft.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 50
  },
  {
    id: 3,
    name: "Athletic Track Pants",
    category: "Men",
    price: 1299,
    image: trackPantImg,
    description: "Comfortable track pants perfect for workouts or lounging.",
    sizes: ["M", "L", "XL"],
    stock: 30
  },
  {
    id: 4,
    name: "Men's Night Pants",
    category: "Men",
    price: 999,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1000&auto=format&fit=crop",
    description: "Soft and breathable night pants for a good night's sleep.",
    sizes: ["M", "L", "XL", "XXL"],
    stock: 40
  },
  {
    id: 5,
    name: "Formal Trousers",
    category: "Men",
    price: 1999,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=1000&auto=format&fit=crop",
    description: "Classic formal trousers for office and events.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 25
  },
  {
    id: 6,
    name: "Sleeveless Gym T-Shirt",
    category: "Men",
    price: 699,
    image: sleevelessImg,
    description: "Lightweight sleeveless t-shirt for maximum mobility.",
    sizes: ["S", "M", "L", "XL"],
    stock: 35
  },
  {
    id: 7,
    name: "Classic Denim Jeans",
    category: "Men",
    price: 2999,
    image: jeansImg,
    description: "Rugged and stylish denim jeans with a comfortable fit.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 45
  },
  {
    id: 8,
    name: "Crisp Formal Shirt",
    category: "Men",
    price: 2199,
    image: formalShirtImg,
    description: "Professional formal shirt, wrinkle-free fabric.",
    sizes: ["38", "40", "42", "44"],
    stock: 25
  },
  {
    id: 9,
    name: "Navy Blue Blazer",
    category: "Men",
    price: 6999,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1000&auto=format&fit=crop",
    description: "Slim fit navy blazer suitable for formal and casual events.",
    sizes: ["38", "40", "42", "44"],
    stock: 10
  },

  // KIDS' COLLECTION
  {
    id: 10,
    name: "Kids' Night Dress",
    category: "Kids",
    price: 799,
    image: kidNightDressImg,
    description: "Soft cotton night dress for sweet dreams. Unisex.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    stock: 20
  },
  {
    id: 11,
    name: "Girls' Short Midi Dress",
    category: "Kids",
    price: 1199,
    image: kidMidiImg,
    description: "Colorful midi dress perfect for summer playdates.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    stock: 15
  },
  {
    id: 12,
    name: "Kids' Colorful Socks (Pack of 3)",
    category: "Kids",
    price: 399,
    image: kidSocksImg,
    description: "Soft and durable socks in fun colors.",
    sizes: ["S", "M", "L"],
    stock: 100
  },
  {
    id: 13,
    name: "Festive Kid's Kurta Set",
    category: "Kids",
    price: 1899,
    image: kidBoyFestiveImg,
    description: "Traditional kurta set for boys, perfect for festivals.",
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    stock: 15
  },
  {
    id: 14,
    name: "Party Wear Frock",
    category: "Kids",
    price: 2499,
    image: kidGirlFrockImg,
    description: "Elegant party frock for little princesses.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    stock: 10
  },
  {
    id: 15,
    name: "Kids' Casual T-Shirt",
    category: "Kids",
    price: 499,
    image: "https://images.unsplash.com/photo-1519238263496-6361d0588697?q=80&w=1000&auto=format&fit=crop",
    description: "Playful printed t-shirt for daily wear.",
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    stock: 50
  }
];

export const categories = [
  { id: 1, name: "Men", image: "men", description: "T-Shirts, Track Pants, Jeans & Formals" },
  { id: 2, name: "Kids", image: "kids", description: "Night wear, Party wear & Accessories" },
];
