import phone from "@/assets/product-phone.jpg";
import laptop from "@/assets/product-laptop.jpg";
import headphones from "@/assets/product-headphones.jpg";
import appliance from "@/assets/product-appliance.jpg";
import watch from "@/assets/product-watch.jpg";
import earbuds from "@/assets/product-earbuds.jpg";

export type Category = "Smartphones" | "Laptops" | "Accessories" | "Appliances";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  oldPrice?: number;
  discount?: number;
  image: string;
  badge?: "SALE" | "NEW" | "HOT";
}

export const products: Product[] = [
  // Smartphones (4)
  { id: "s1", name: "Nova X Pro 5G", category: "Smartphones", price: 899, oldPrice: 1099, discount: 18, image: phone, badge: "SALE" },
  { id: "s2", name: "Nova Lite 5G", category: "Smartphones", price: 549, image: phone, badge: "NEW" },
  { id: "s3", name: "Nova Ultra Max", category: "Smartphones", price: 1199, oldPrice: 1399, discount: 14, image: phone, badge: "HOT" },
  { id: "s4", name: "Nova Mini Edge", category: "Smartphones", price: 449, image: phone },

  // Laptops (4)
  { id: "l1", name: "AeroBook 14 Ultra", category: "Laptops", price: 1499, image: laptop, badge: "NEW" },
  { id: "l2", name: "AeroBook 16 Pro", category: "Laptops", price: 2199, oldPrice: 2499, discount: 12, image: laptop, badge: "SALE" },
  { id: "l3", name: "AeroBook Air 13", category: "Laptops", price: 1099, image: laptop },
  { id: "l4", name: "AeroBook Studio X", category: "Laptops", price: 2799, oldPrice: 2999, discount: 7, image: laptop, badge: "HOT" },

  // Accessories (4)
  { id: "a1", name: "PulseSound Wireless", category: "Accessories", price: 199, oldPrice: 249, discount: 20, image: headphones, badge: "SALE" },
  { id: "a2", name: "ChronoFit S2 Watch", category: "Accessories", price: 279, oldPrice: 329, discount: 15, image: watch, badge: "HOT" },
  { id: "a3", name: "EchoBuds Mini", category: "Accessories", price: 129, image: earbuds, badge: "NEW" },
  { id: "a4", name: "PulseSound Studio", category: "Accessories", price: 349, image: headphones },

  // Appliances (4)
  { id: "h1", name: "PureAir Smart Tower", category: "Appliances", price: 349, image: appliance },
  { id: "h2", name: "PureAir Compact", category: "Appliances", price: 199, oldPrice: 249, discount: 20, image: appliance, badge: "SALE" },
  { id: "h3", name: "NovaBrew Coffee AI", category: "Appliances", price: 429, image: appliance, badge: "NEW" },
  { id: "h4", name: "SmartChef Oven Pro", category: "Appliances", price: 799, oldPrice: 899, discount: 11, image: appliance, badge: "HOT" },
];

export const categories: { name: Category; icon: string; description: string }[] = [
  { name: "Smartphones", icon: "Smartphone", description: "Latest 5G phones" },
  { name: "Laptops", icon: "Laptop", description: "Powerful workstations" },
  { name: "Accessories", icon: "Headphones", description: "Audio & wearables" },
  { name: "Appliances", icon: "Zap", description: "Smart home tech" },
];
