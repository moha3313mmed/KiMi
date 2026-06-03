export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  image: string;
  category: string;
  description: string;
  sizes: number[];
  images: string[];
}

export interface Category {
  id: number;
  name: string;
  count: number;
  image: string;
}

export const categories: Category[] = [
  { id: 1, name: "أحذية رسمية", count: 24, image: "/images/section-formal.jpg" },
  { id: 2, name: "أحذية كاجوال", count: 18, image: "/images/section-casual.jpg" },
  { id: 3, name: "أحذية رياضية فاخرة", count: 12, image: "/images/section-sneakers.jpg" },
  { id: 4, name: "بوتات", count: 15, image: "/images/section-boots.jpg" },
  { id: 5, name: "صنادل فاخرة", count: 8, image: "/images/section-sandals.jpg" },
  { id: 6, name: "أحذية جلدية", count: 20, image: "/images/section-leather.jpg" },
  { id: 7, name: "أحذية كلاسيكية", count: 16, image: "/images/section-classic.jpg" },
  { id: 8, name: "تشكيلة جديدة", count: 10, image: "/images/section-new.jpg" },
];

export const brands = [
  "Berluti", "John Lobb", "Edward Green", "Gaziano & Girling",
  "Corthay", "Saint Crispin's", "Santoni", "Ferragamo",
  "Prada", "Gucci", "Loro Piana", "Church's"
];

const desc = "حذاء فاخر من أجود أنواع الجلد الإيطالي، مصنوع يدوياً بعناية فائقة. يتميز بتصميم أنيق يناسب المناسبات الرسمية والعمل اليومي. الجلد الطبيعي يمنحك راحة استثنائية مع مظهر فاخر يدوم طويلاً.";

export const products: Product[] = [
  { id: 1, name: "حذاء أوكسفورد كلاسيكي", brand: "Berluti", price: 4500, image: "/images/product-1.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: ["/images/product-1.jpg", "/images/product-9.jpg", "/images/product-11.jpg", "/images/product-6.jpg"] },
  { id: 2, name: "حذاء لوفر جلدي", brand: "Gucci", price: 3200, image: "/images/product-2.jpg", category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-2.jpg", "/images/product-2.jpg", "/images/product-2.jpg", "/images/product-2.jpg"] },
  { id: 3, name: "بوت تشيلسي فاخر", brand: "John Lobb", price: 5800, image: "/images/product-3.jpg", category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: ["/images/product-3.jpg", "/images/product-3.jpg", "/images/product-3.jpg", "/images/product-3.jpg"] },
  { id: 4, name: "سنيكرز فاخر جلدي", brand: "Prada", price: 2900, image: "/images/product-4.jpg", category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-4.jpg", "/images/product-4.jpg", "/images/product-4.jpg", "/images/product-4.jpg"] },
  { id: 5, name: "حذاء مونك ستراب", brand: "Ferragamo", price: 3800, image: "/images/product-5.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: ["/images/product-5.jpg", "/images/product-5.jpg", "/images/product-5.jpg", "/images/product-5.jpg"] },
  { id: 6, name: "حذاء دربي كلاسيكي", brand: "Edward Green", price: 4200, image: "/images/product-6.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-6.jpg", "/images/product-1.jpg", "/images/product-6.jpg", "/images/product-6.jpg"] },
  { id: 7, name: "صندل جلدي فاخر", brand: "Loro Piana", price: 2400, image: "/images/product-7.jpg", category: "صنادل فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-7.jpg", "/images/product-7.jpg", "/images/product-7.jpg", "/images/product-7.jpg"] },
  { id: 8, name: "بوت جلدي قصير", brand: "Santoni", price: 3600, image: "/images/product-8.jpg", category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: ["/images/product-8.jpg", "/images/product-8.jpg", "/images/product-8.jpg", "/images/product-8.jpg"] },
  { id: 9, name: "حذاء أوكسفورد براءات", brand: "Church's", price: 3900, image: "/images/product-9.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-9.jpg", "/images/product-1.jpg", "/images/product-9.jpg", "/images/product-9.jpg"] },
  { id: 10, name: "حذاء لوفر مخملي", brand: "Gucci", price: 3800, image: "/images/product-2.jpg", category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43], images: ["/images/product-2.jpg", "/images/product-2.jpg", "/images/product-2.jpg", "/images/product-2.jpg"] },
  { id: 11, name: "بوت جلدي طويل", brand: "John Lobb", price: 6200, image: "/images/product-3.jpg", category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-3.jpg", "/images/product-3.jpg", "/images/product-3.jpg", "/images/product-3.jpg"] },
  { id: 12, name: "سنيكرز منخفض", brand: "Prada", price: 2600, image: "/images/product-4.jpg", category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-4.jpg", "/images/product-4.jpg", "/images/product-4.jpg", "/images/product-4.jpg"] },
  { id: 13, name: "حذاء بروغ نحيف", brand: "Berluti", price: 4800, image: "/images/product-1.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: ["/images/product-1.jpg", "/images/product-9.jpg", "/images/product-1.jpg", "/images/product-1.jpg"] },
  { id: 14, name: "حذاء لوفر سلسلة", brand: "Ferragamo", price: 3400, image: "/images/product-5.jpg", category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-5.jpg", "/images/product-5.jpg", "/images/product-5.jpg", "/images/product-5.jpg"] },
  { id: 15, name: "بوت صحراوي", brand: "Santoni", price: 4100, image: "/images/product-10.jpg", category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-10.jpg", "/images/product-10.jpg", "/images/product-10.jpg", "/images/product-10.jpg"] },
  { id: 16, name: "صندل جلدي مريح", brand: "Loro Piana", price: 2100, image: "/images/product-7.jpg", category: "صنادل فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-7.jpg", "/images/product-7.jpg", "/images/product-7.jpg", "/images/product-7.jpg"] },
  { id: 17, name: "حذاء أوكسفورد أسود", brand: "Edward Green", price: 4500, image: "/images/product-9.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-9.jpg", "/images/product-1.jpg", "/images/product-9.jpg", "/images/product-9.jpg"] },
  { id: 18, name: "حذاء كاجوال جلدي", brand: "Berluti", price: 3600, image: "/images/product-6.jpg", category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-6.jpg", "/images/product-6.jpg", "/images/product-6.jpg", "/images/product-6.jpg"] },
  { id: 19, name: "سنيكرز أبيض نقي", brand: "Prada", price: 2800, image: "/images/product-4.jpg", category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-4.jpg", "/images/product-4.jpg", "/images/product-4.jpg", "/images/product-4.jpg"] },
  { id: 20, name: "بوت تشيلسي بني", brand: "John Lobb", price: 5400, image: "/images/product-8.jpg", category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: ["/images/product-8.jpg", "/images/product-8.jpg", "/images/product-8.jpg", "/images/product-8.jpg"] },
  { id: 21, name: "حذاء مونك مزدوج", brand: "Ferragamo", price: 3900, image: "/images/product-5.jpg", category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-5.jpg", "/images/product-5.jpg", "/images/product-5.jpg", "/images/product-5.jpg"] },
  { id: 22, name: "صندل كلاسيكي", brand: "Gucci", price: 2600, image: "/images/product-7.jpg", category: "صنادل فاخرة", description: desc, sizes: [40, 41, 42, 43], images: ["/images/product-7.jpg", "/images/product-7.jpg", "/images/product-7.jpg", "/images/product-7.jpg"] },
  { id: 23, name: "حذاء رياضي فاخر", brand: "Berluti", price: 4200, image: "/images/product-11.jpg", category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-11.jpg", "/images/product-11.jpg", "/images/product-11.jpg", "/images/product-11.jpg"] },
  { id: 24, name: "بوت جلدي كلاسيكي", brand: "Church's", price: 3800, image: "/images/product-10.jpg", category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44], images: ["/images/product-10.jpg", "/images/product-10.jpg", "/images/product-10.jpg", "/images/product-10.jpg"] },
];

export const featuredProducts = products.slice(0, 8);

export const getProductById = (id: number): Product | undefined =>
  products.find((p) => p.id === id);

export const getProductsByCategory = (category: string): Product[] =>
  products.filter((p) => p.category === category);

export const getRelatedProducts = (productId: number): Product[] => {
  const product = getProductById(productId);
  if (!product) return [];
  return products
    .filter((p) => p.category === product.category && p.id !== productId)
    .slice(0, 4);
};
