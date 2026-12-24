/*
 * SAMPLE DATA FOR DEVELOPMENT ONLY. These are not real DuoNext products or prices.
 * Replaced by Supabase in Phase 3.
 */
import type { Product } from "@/types/product";

const DRESS_SIZES = ["S", "M", "L", "XL"];
const ONE = ["One size"];

export const sampleProducts: Product[] = [
  { id: "d1", slug: "floral-cotton-dress", name: "Floral Cotton Dress", category: "dresses", subcategory: "Day dresses", price: 129900, compareAtPrice: 159900, colour: { name: "Blush", hex: "#E8C9C1" }, sizes: DRESS_SIZES, stock: 8, art: "a-line", isNew: true, isBestseller: true },
  { id: "d2", slug: "rosewood-wrap-dress", name: "Rosewood Wrap Dress", category: "dresses", subcategory: "Wrap dresses", price: 149900, colour: { name: "Rosewood", hex: "#C98F83" }, sizes: DRESS_SIZES, stock: 5, art: "wrap", isNew: true, isTrending: true },
  { id: "d3", slug: "ivory-garden-maxi", name: "Ivory Garden Maxi", category: "dresses", subcategory: "Maxi dresses", price: 189900, compareAtPrice: 219900, colour: { name: "Ivory", hex: "#F3E6D8" }, sizes: ["S", "M", "L"], stock: 4, art: "maxi", isBestseller: true, isTrending: true },
  { id: "d4", slug: "mocha-slip-dress", name: "Mocha Slip Dress", category: "dresses", subcategory: "Evening dresses", price: 139900, colour: { name: "Mocha", hex: "#95695C" }, sizes: ["S", "M", "L"], stock: 0, art: "slip", isNew: true },
  { id: "j1", slug: "rose-gold-earrings", name: "Rose Gold Drop Earrings", category: "jewellery", subcategory: "Earrings", price: 49900, compareAtPrice: 64900, colour: { name: "Rose gold", hex: "#C98F83" }, sizes: ONE, stock: 12, art: "earrings", isNew: true, isBestseller: true },
  { id: "j2", slug: "petal-pendant-necklace", name: "Petal Pendant Necklace", category: "jewellery", subcategory: "Necklaces", price: 69900, colour: { name: "Gold", hex: "#B98A4E" }, sizes: ONE, stock: 9, art: "necklace", isTrending: true, isBestseller: true },
  { id: "j3", slug: "charm-bracelet", name: "Little Charm Bracelet", category: "jewellery", subcategory: "Bracelets", price: 39900, colour: { name: "Gold", hex: "#B98A4E" }, sizes: ONE, stock: 15, art: "bracelet", isNew: true },
  { id: "j4", slug: "blossom-ring", name: "Blossom Ring", category: "jewellery", subcategory: "Rings", price: 29900, colour: { name: "Rose gold", hex: "#C98F83" }, sizes: ["6", "7", "8"], stock: 7, art: "ring", isTrending: true },
  { id: "j5", slug: "pearl-jewellery-set", name: "Pearl Occasion Set", category: "jewellery", subcategory: "Jewellery Sets", price: 119900, compareAtPrice: 149900, colour: { name: "Pearl", hex: "#F3E6D8" }, sizes: ONE, stock: 3, art: "set", isBestseller: true },
  { id: "j6", slug: "bloom-hair-clip", name: "Bloom Hair Clip", category: "jewellery", subcategory: "Other Accessories", price: 19900, colour: { name: "Blush", hex: "#E8C9C1" }, sizes: ONE, stock: 20, art: "clip", isNew: true },
];
