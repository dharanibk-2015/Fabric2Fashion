import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Map product IDs to their correct image files
const generateProductImage = (id: number): string => {
  const imageMap: { [key: number]: string } = {
    // MEN'S CASUAL WEAR
    1: "/images/products/mens_linen_shirt.jpg",                    // Classic Linen Shirt
    2: "/images/products/mens_cotton_tshirt.jpg",                  // Premium Cotton T-Shirt
    16: "/images/products/mens_striped_shirt.jpg",                 // Striped Casual Shirt
    17: "/images/products/mens_polo_navy.jpg",                     // Polo T-Shirt Navy
    18: "/images/products/mens_hawaiian_shirt.jpg",                // Hawaiian Printed Shirt
    
    // MEN'S FORMAL WEAR
    5: "/images/products/mens_formal_trousers.jpg",                // Formal Trousers
    8: "/images/products/mens_formal_shirt.jpg",                   // Crisp Formal Shirt
    9: "/images/products/mens_navy_blazer.jpg",                    // Navy Blue Blazer
    19: "/images/products/mens_black_trousers.jpg",                // Black Formal Trousers
    20: "/images/products/mens_grey_blazer.jpg",                   // Charcoal Grey Blazer
    21: "/images/products/mens_white_dress_shirt.jpg",             // White Dress Shirt
    
    // MEN'S SPORTSWEAR
    3: "/images/products/mens_track_pants.jpg",                    // Athletic Track Pants
    6: "/images/products/mens_sleeveless_tshirt.jpg",              // Sleeveless Gym T-Shirt
    22: "/images/products/mens_running_shorts.jpg",                // Black Running Shorts
    23: "/images/products/mens_compression_shirt.jpg",             // Sports Compression T-Shirt
    24: "/images/products/mens_jogger_pants.jpg",                  // Jogger Pants Navy
    
    // MEN'S DENIM & JEANS
    7: "/images/products/mens_classic_jeans.jpg",                  // Classic Denim Jeans
    25: "/images/products/mens_slim_jeans.jpg",                    // Slim Fit Dark Jeans
    26: "/images/products/mens_distressed_jeans.jpg",              // Distressed Blue Jeans
    27: "/images/products/mens_light_wash_jeans.jpg",              // Light Wash Casual Jeans
    
    // MEN'S NIGHTWEAR
    4: "/images/products/mens_night_pants.jpg",                    // Men's Night Pants
    28: "/images/products/mens_cotton_night_shirt.jpg",            // Cotton Night Shirt
    29: "/images/products/mens_silk_pajama.jpg",                   // Silk Pajama Set
    
    // KIDS' CASUAL WEAR
    15: "/images/products/kids_casual_tshirt.jpg",                 // Kids' Casual T-Shirt
    30: "/images/products/kids_striped_tshirt.jpg",                // Kids' Striped T-Shirt
    31: "/images/products/kids_graphic_tshirt.jpg",                // Kids' Graphic T-Shirt
    32: "/images/products/kids_polo_shirt.jpg",                    // Kids' Polo Shirt
    33: "/images/products/kids_casual_shirt.jpg",                  // Kids' Casual Shirt
    
    // KIDS' PARTY WEAR
    14: "/images/products/kids_party_frock.jpg",                   // Party Wear Frock
    13: "/images/products/kids_kurta_set.jpg",                     // Festive Kid's Kurta Set
    34: "/images/products/kids_embroidered_frock.jpg",             // Girls' Embroidered Frock
    35: "/images/products/kids_formal_outfit.jpg",                 // Boys' Formal Shirt & Pants
    36: "/images/products/kids_party_dress.jpg",                   // Girls' Party Dress
    
    // KIDS' DRESSES & FROCKS
    11: "/images/products/kids_midi_dress.jpg",                    // Girls' Short Midi Dress
    37: "/images/products/kids_sundress.jpg",                      // Girls' Printed Sundress
    38: "/images/products/kids_denim_dress.jpg",                   // Girls' Denim Dress
    39: "/images/products/kids_floral_dress.jpg",                  // Girls' Floral Dress
    
    // KIDS' NIGHTWEAR
    10: "/images/products/kids_night_dress.jpg",                   // Kids' Night Dress
    40: "/images/products/kids_night_suit.jpg",                    // Kids' Printed Night Suit
    41: "/images/products/kids_pajamas.jpg",                       // Unisex Night Pajamas
    42: "/images/products/kids_thermal_dress.jpg",                 // Kids' Thermal Night Dress
    
    // KIDS' ACCESSORIES
    12: "/images/products/kids_socks.jpg",                         // Kids' Colorful Socks
    43: "/images/products/kids_caps_hats.jpg",                     // Kids' Caps & Hats Set
    44: "/images/products/kids_scarves.jpg",                       // Kids' Colorful Scarves
    45: "/images/products/kids_gloves_mittens.jpg"                 // Kids' Gloves & Mittens
  };
  
  return imageMap[id] || "/images/products/placeholder.jpg";
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data
export const products = [
  // ==================== MEN'S COLLECTION ====================
  
  // MEN'S CASUAL WEAR
  {
    id: 1,
    name: "Classic Linen Shirt",
    category: "Men",
    subcategory: "Casual Wear",
    price: 2499,
    image: generateProductImage(1),
    description: "Breathable pure linen shirt in natural beige. Perfect for summer.",
    sizes: ["S", "M", "L", "XL"],
    stock: 20
  },
  {
    id: 2,
    name: "Premium Cotton T-Shirt",
    category: "Men",
    subcategory: "Casual Wear",
    price: 899,
    image: generateProductImage(2),
    description: "High-quality cotton t-shirt for everyday wear. Durable and soft.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 50
  },
  {
    id: 16,
    name: "Striped Casual Shirt",
    category: "Men",
    subcategory: "Casual Wear",
    price: 1799,
    image: generateProductImage(16),
    description: "Classic striped shirt perfect for casual outings.",
    sizes: ["S", "M", "L", "XL"],
    stock: 25
  },
  {
    id: 17,
    name: "Polo T-Shirt Navy",
    category: "Men",
    subcategory: "Casual Wear",
    price: 1299,
    image: generateProductImage(17),
    description: "Elegant polo t-shirt in navy blue with embroidered logo.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 30
  },
  {
    id: 18,
    name: "Hawaiian Printed Shirt",
    category: "Men",
    subcategory: "Casual Wear",
    price: 1999,
    image: generateProductImage(18),
    description: "Vibrant Hawaiian print shirt for casual vacation vibes.",
    sizes: ["M", "L", "XL"],
    stock: 18
  },
  
  // MEN'S FORMAL WEAR
  {
    id: 5,
    name: "Formal Trousers",
    category: "Men",
    subcategory: "Formal Wear",
    price: 1999,
    image: generateProductImage(5),
    description: "Classic formal trousers for office and events.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 25
  },
  {
    id: 8,
    name: "Crisp Formal Shirt",
    category: "Men",
    subcategory: "Formal Wear",
    price: 2199,
    image: generateProductImage(8),
    description: "Professional formal shirt, wrinkle-free fabric.",
    sizes: ["38", "40", "42", "44"],
    stock: 25
  },
  {
    id: 9,
    name: "Navy Blue Blazer",
    category: "Men",
    subcategory: "Formal Wear",
    price: 6999,
    image: generateProductImage(9),
    description: "Slim fit navy blazer suitable for formal and casual events.",
    sizes: ["38", "40", "42", "44"],
    stock: 10
  },
  {
    id: 19,
    name: "Black Formal Trousers",
    category: "Men",
    subcategory: "Formal Wear",
    price: 2299,
    image: generateProductImage(19),
    description: "Premium black formal trousers with premium finish.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 20
  },
  {
    id: 20,
    name: "Charcoal Grey Blazer",
    category: "Men",
    subcategory: "Formal Wear",
    price: 7499,
    image: generateProductImage(20),
    description: "Sophisticated charcoal grey blazer for business meetings.",
    sizes: ["38", "40", "42", "44"],
    stock: 8
  },
  {
    id: 21,
    name: "White Dress Shirt",
    category: "Men",
    subcategory: "Formal Wear",
    price: 1899,
    image: generateProductImage(21),
    description: "Pure white dress shirt, perfect for all formal occasions.",
    sizes: ["38", "40", "42", "44"],
    stock: 30
  },
  
  // MEN'S SPORTSWEAR
  {
    id: 3,
    name: "Athletic Track Pants",
    category: "Men",
    subcategory: "Sportswear",
    price: 1299,
    image: generateProductImage(3),
    description: "Comfortable track pants perfect for workouts or lounging.",
    sizes: ["M", "L", "XL"],
    stock: 30
  },
  {
    id: 6,
    name: "Sleeveless Gym T-Shirt",
    category: "Men",
    subcategory: "Sportswear",
    price: 699,
    image: generateProductImage(6),
    description: "Lightweight sleeveless t-shirt for maximum mobility.",
    sizes: ["S", "M", "L", "XL"],
    stock: 35
  },
  {
    id: 22,
    name: "Black Running Shorts",
    category: "Men",
    subcategory: "Sportswear",
    price: 999,
    image: generateProductImage(22),
    description: "Breathable running shorts with inner mesh lining.",
    sizes: ["S", "M", "L", "XL"],
    stock: 40
  },
  {
    id: 23,
    name: "Sports Compression T-Shirt",
    category: "Men",
    subcategory: "Sportswear",
    price: 1599,
    image: generateProductImage(23),
    description: "High-performance compression t-shirt for intense workouts.",
    sizes: ["S", "M", "L", "XL"],
    stock: 25
  },
  {
    id: 24,
    name: "Jogger Pants Navy",
    category: "Men",
    subcategory: "Sportswear",
    price: 1699,
    image: generateProductImage(24),
    description: "Comfortable navy jogger pants with side pockets.",
    sizes: ["M", "L", "XL", "XXL"],
    stock: 35
  },
  
  // MEN'S DENIM & JEANS
  {
    id: 7,
    name: "Classic Denim Jeans",
    category: "Men",
    subcategory: "Denim & Jeans",
    price: 2999,
    image: generateProductImage(7),
    description: "Rugged and stylish denim jeans with a comfortable fit.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 45
  },
  {
    id: 25,
    name: "Slim Fit Dark Jeans",
    category: "Men",
    subcategory: "Denim & Jeans",
    price: 2799,
    image: generateProductImage(25),
    description: "Trendy slim fit jeans in dark indigo wash.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 40
  },
  {
    id: 26,
    name: "Distressed Blue Jeans",
    category: "Men",
    subcategory: "Denim & Jeans",
    price: 3299,
    image: generateProductImage(26),
    description: "Stylish distressed jeans with ripped detailing.",
    sizes: ["30", "32", "34", "36"],
    stock: 20
  },
  {
    id: 27,
    name: "Light Wash Casual Jeans",
    category: "Men",
    subcategory: "Denim & Jeans",
    price: 2599,
    image: generateProductImage(27),
    description: "Light wash jeans perfect for casual summer looks.",
    sizes: ["30", "32", "34", "36", "38"],
    stock: 35
  },
  
  // MEN'S NIGHTWEAR
  {
    id: 4,
    name: "Men's Night Pants",
    category: "Men",
    subcategory: "Nightwear",
    price: 999,
    image: generateProductImage(4),
    description: "Soft and breathable night pants for a good night's sleep.",
    sizes: ["M", "L", "XL", "XXL"],
    stock: 40
  },
  {
    id: 28,
    name: "Cotton Night Shirt",
    category: "Men",
    subcategory: "Nightwear",
    price: 799,
    image: generateProductImage(28),
    description: "Comfortable cotton night shirt with easy-care fabric.",
    sizes: ["M", "L", "XL", "XXL"],
    stock: 30
  },
  {
    id: 29,
    name: "Silk Pajama Set",
    category: "Men",
    subcategory: "Nightwear",
    price: 2499,
    image: generateProductImage(29),
    description: "Luxurious silk pajama set for ultimate comfort.",
    sizes: ["M", "L", "XL"],
    stock: 15
  },
  
  // ==================== KIDS' COLLECTION ====================
  
  // KIDS' CASUAL WEAR
  {
    id: 15,
    name: "Kids' Casual T-Shirt",
    category: "Kids",
    subcategory: "Casual Wear",
    price: 499,
    image: generateProductImage(15),
    description: "Playful printed t-shirt for daily wear.",
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    color: "Red",
    stock: 50
  },
  {
    id: 30,
    name: "Kids' Striped T-Shirt",
    category: "Kids",
    subcategory: "Casual Wear",
    price: 599,
    image: generateProductImage(30),
    description: "Classic striped t-shirt in fun colors.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    color: "Multicolor",
    stock: 45
  },
  {
    id: 31,
    name: "Kids' Graphic T-Shirt",
    category: "Kids",
    subcategory: "Casual Wear",
    price: 699,
    image: generateProductImage(31),
    description: "Cool graphic t-shirt with cartoon characters.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    color: "Blue",
    stock: 40
  },
  {
    id: 32,
    name: "Kids' Polo Shirt",
    category: "Kids",
    subcategory: "Casual Wear",
    price: 899,
    image: generateProductImage(32),
    description: "Smart polo shirt for kids, perfect for school outings.",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    color: "Beige",
    stock: 35
  },
  {
    id: 33,
    name: "Kids' Casual Shirt",
    category: "Kids",
    subcategory: "Casual Wear",
    price: 1099,
    image: generateProductImage(33),
    description: "Comfortable casual shirt for everyday adventures.",
    sizes: ["4-5Y", "6-7Y", "8-9Y"],
    color: "Gray",
    stock: 30
  },
  
  // KIDS' PARTY WEAR
  {
    id: 14,
    name: "Party Wear Frock",
    category: "Kids",
    subcategory: "Party Wear",
    price: 2499,
    image: generateProductImage(14),
    description: "Elegant party frock for little princesses.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    color: "Pink",
    stock: 10
  },
  {
    id: 13,
    name: "Festive Kid's Kurta Set",
    category: "Kids",
    subcategory: "Party Wear",
    price: 1899,
    image: generateProductImage(13),
    description: "Traditional kurta set for boys, perfect for festivals.",
    sizes: ["2-3Y", "4-5Y", "6-7Y"],
    color: "Beige",
    stock: 15
  },
  {
    id: 34,
    name: "Girls' Embroidered Frock",
    category: "Kids",
    subcategory: "Party Wear",
    price: 2899,
    image: generateProductImage(34),
    description: "Beautiful embroidered frock for special occasions.",
    sizes: ["4-5Y", "6-7Y", "8-9Y"],
    color: "Pink",
    stock: 8
  },
  {
    id: 35,
    name: "Boys' Formal Shirt & Pants",
    category: "Kids",
    subcategory: "Party Wear",
    price: 2199,
    image: generateProductImage(35),
    description: "Smart formal outfit set for boys.",
    sizes: ["4-5Y", "6-7Y", "8-9Y"],
    color: "Black",
    stock: 12
  },
  {
    id: 36,
    name: "Girls' Party Dress",
    category: "Kids",
    subcategory: "Party Wear",
    price: 3299,
    image: generateProductImage(36),
    description: "Stunning party dress with sequin details.",
    sizes: ["5-6Y", "7-8Y", "9-10Y"],
    color: "Gold",
    stock: 6
  },
  
  // KIDS' DRESSES & FROCKS
  {
    id: 11,
    name: "Girls' Short Midi Dress",
    category: "Kids",
    subcategory: "Dresses & Frocks",
    price: 1199,
    image: generateProductImage(11),
    description: "Colorful midi dress perfect for summer playdates.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    color: "Multicolor",
    stock: 15
  },
  {
    id: 37,
    name: "Girls' Printed Sundress",
    category: "Kids",
    subcategory: "Dresses & Frocks",
    price: 1399,
    image: generateProductImage(37),
    description: "Bright printed sundress perfect for warm weather.",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    color: "Pink",
    stock: 25
  },
  {
    id: 38,
    name: "Girls' Denim Dress",
    category: "Kids",
    subcategory: "Dresses & Frocks",
    price: 1599,
    image: generateProductImage(38),
    description: "Trendy denim dress with cute pockets.",
    sizes: ["4-5Y", "6-7Y", "8-9Y"],
    color: "Blue",
    stock: 20
  },
  {
    id: 39,
    name: "Girls' Floral Dress",
    category: "Kids",
    subcategory: "Dresses & Frocks",
    price: 1699,
    image: generateProductImage(39),
    description: "Beautiful floral pattern dress for flower girls.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    color: "Multicolor",
    stock: 18
  },
  
  // KIDS' NIGHTWEAR
  {
    id: 10,
    name: "Kids' Night Dress",
    category: "Kids",
    subcategory: "Nightwear",
    price: 799,
    image: generateProductImage(10),
    description: "Soft cotton night dress for sweet dreams. Unisex.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    color: "White",
    stock: 20
  },
  {
    id: 40,
    name: "Kids' Printed Night Suit",
    category: "Kids",
    subcategory: "Nightwear",
    price: 999,
    image: generateProductImage(40),
    description: "Fun printed night suit for comfortable sleep.",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    color: "Multicolor",
    stock: 35
  },
  {
    id: 41,
    name: "Unisex Night Pajamas",
    category: "Kids",
    subcategory: "Nightwear",
    price: 899,
    image: generateProductImage(41),
    description: "Cozy pajama set for boys and girls.",
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    color: "White",
    stock: 40
  },
  {
    id: 42,
    name: "Kids' Thermal Night Dress",
    category: "Kids",
    subcategory: "Nightwear",
    price: 1199,
    image: generateProductImage(42),
    description: "Warm thermal night dress for winters.",
    sizes: ["3-4Y", "5-6Y", "7-8Y"],
    color: "Gray",
    stock: 25
  },
  
  // KIDS' ACCESSORIES
  {
    id: 12,
    name: "Kids' Colorful Socks (Pack of 3)",
    category: "Kids",
    subcategory: "Accessories",
    price: 399,
    image: generateProductImage(12),
    description: "Soft and durable socks in fun colors.",
    sizes: ["S", "M", "L"],
    color: "Multicolor",
    stock: 100
  },
  {
    id: 43,
    name: "Kids' Caps & Hats Set",
    category: "Kids",
    subcategory: "Accessories",
    price: 599,
    image: generateProductImage(43),
    description: "Collection of cute caps and hats for kids.",
    sizes: ["One Size"],
    color: "Multicolor",
    stock: 50
  },
  {
    id: 44,
    name: "Kids' Colorful Scarves",
    category: "Kids",
    subcategory: "Accessories",
    price: 499,
    image: generateProductImage(44),
    description: "Warm and colorful scarves for kids.",
    sizes: ["One Size"],
    color: "Multicolor",
    stock: 40
  },
  {
    id: 45,
    name: "Kids' Gloves & Mittens",
    category: "Kids",
    subcategory: "Accessories",
    price: 549,
    image: generateProductImage(45),
    description: "Cozy gloves and mittens for cold weather.",
    sizes: ["S", "M", "L"],
    color: "Beige",
    stock: 35
  }
];

export const categories = [
  { id: 1, name: "Men", image: "men", description: "T-Shirts, Track Pants, Jeans & Formals" },
  { id: 2, name: "Kids", image: "kids", description: "Night wear, Party wear & Accessories" },
];

export const menSubcategories = [
  { id: 1, name: "Casual Wear", description: "T-Shirts, Shirts & Casual Outfits" },
  { id: 2, name: "Formal Wear", description: "Blazers, Formal Shirts & Trousers" },
  { id: 3, name: "Sportswear", description: "Track Pants, Gym Wear & Sports Shorts" },
  { id: 4, name: "Denim & Jeans", description: "Jeans in All Washes & Fits" },
  { id: 5, name: "Nightwear", description: "Night Pants, Pajamas & Sleep Wear" },
];

export const kidsSubcategories = [
  { id: 1, name: "Casual Wear", description: "T-Shirts, Shirts & Daily Wear" },
  { id: 2, name: "Party Wear", description: "Frocks, Kurtas & Festive Outfits" },
  { id: 3, name: "Dresses & Frocks", description: "Summer Dresses & Fancy Frocks" },
  { id: 4, name: "Nightwear", description: "Night Dresses & Pajamas" },
  { id: 5, name: "Accessories", description: "Socks, Caps, Scarves & Gloves" },
];
