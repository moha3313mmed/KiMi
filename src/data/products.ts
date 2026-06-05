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
  { id: 1, name: "أحذية رسمية", count: 24, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&h=600&fit=crop" },
  { id: 2, name: "أحذية كاجوال", count: 18, image: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=600&fit=crop" },
  { id: 3, name: "أحذية رياضية فاخرة", count: 12, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop" },
  { id: 4, name: "بوتات", count: 15, image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=600&fit=crop" },
  { id: 5, name: "صنادل فاخرة", count: 8, image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&h=600&fit=crop" },
  { id: 6, name: "أحذية جلدية", count: 20, image: "https://images.unsplash.com/photo-1478186510433-7924ee0abeaa?w=800&h=600&fit=crop" },
  { id: 7, name: "أحذية كلاسيكية", count: 16, image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&h=600&fit=crop" },
  { id: 8, name: "تشكيلة جديدة", count: 10, image: "https://images.unsplash.com/photo-1491553895911-0055uj9963a6?w=800&h=600&fit=crop" },
];

export const brands = [
  "Berluti", "John Lobb", "Edward Green", "Gaziano & Girling",
  "Corthay", "Saint Crispin's", "Santoni", "Ferragamo",
  "Prada", "Gucci", "Loro Piana", "Church's"
];

const desc = "حذاء فاخر من أجود أنواع الجلد الإيطالي، مصنوع يدوياً بعناية فائقة. يتميز بتصميم أنيق يناسب المناسبات الرسمية والعمل اليومي. الجلد الطبيعي يمنحك راحة استثنائية مع مظهر فاخر يدوم طويلاً.";

// Product images from Unsplash
const productImages = {
  oxford: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&h=800&fit=crop",
  loafer: "https://images.unsplash.com/photo-1582897085656-c636d006a246?w=800&h=800&fit=crop",
  chelsea: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=800&h=800&fit=crop",
  sneaker: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=800&fit=crop",
  monk: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=800&h=800&fit=crop",
  derby: "https://images.unsplash.com/photo-1478186510433-7924ee0abeaa?w=800&h=800&fit=crop",
  sandal: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&h=800&fit=crop",
  boot: "https://images.unsplash.com/photo-1605812860427-4024433a70fd?w=800&h=800&fit=crop",
  brogue: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&h=800&fit=crop",
  desert: "https://images.unsplash.com/photo-1603808033192-082d6919d3e1?w=800&h=800&fit=crop",
  sport: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800&h=800&fit=crop",
};

export const products: Product[] = [
  { id: 1, name: "حذاء أوكسفورد كلاسيكي", brand: "Berluti", price: 4500, image: productImages.oxford, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: [productImages.oxford, productImages.brogue, productImages.sport, productImages.derby] },
  { id: 2, name: "حذاء لوفر جلدي", brand: "Gucci", price: 3200, image: productImages.loafer, category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.loafer, productImages.loafer, productImages.loafer, productImages.loafer] },
  { id: 3, name: "بوت تشيلسي فاخر", brand: "John Lobb", price: 5800, image: productImages.chelsea, category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: [productImages.chelsea, productImages.chelsea, productImages.chelsea, productImages.chelsea] },
  { id: 4, name: "سنيكرز فاخر جلدي", brand: "Prada", price: 2900, image: productImages.sneaker, category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.sneaker, productImages.sneaker, productImages.sneaker, productImages.sneaker] },
  { id: 5, name: "حذاء مونك ستراب", brand: "Ferragamo", price: 3800, image: productImages.monk, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: [productImages.monk, productImages.monk, productImages.monk, productImages.monk] },
  { id: 6, name: "حذاء دربي كلاسيكي", brand: "Edward Green", price: 4200, image: productImages.derby, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.derby, productImages.oxford, productImages.derby, productImages.derby] },
  { id: 7, name: "صندل جلدي فاخر", brand: "Loro Piana", price: 2400, image: productImages.sandal, category: "صنادل فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.sandal, productImages.sandal, productImages.sandal, productImages.sandal] },
  { id: 8, name: "بوت جلدي قصير", brand: "Santoni", price: 3600, image: productImages.boot, category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: [productImages.boot, productImages.boot, productImages.boot, productImages.boot] },
  { id: 9, name: "حذاء أوكسفورد براءات", brand: "Church's", price: 3900, image: productImages.brogue, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.brogue, productImages.oxford, productImages.brogue, productImages.brogue] },
  { id: 10, name: "حذاء لوفر مخملي", brand: "Gucci", price: 3800, image: productImages.loafer, category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43], images: [productImages.loafer, productImages.loafer, productImages.loafer, productImages.loafer] },
  { id: 11, name: "بوت جلدي طويل", brand: "John Lobb", price: 6200, image: productImages.chelsea, category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.chelsea, productImages.chelsea, productImages.chelsea, productImages.chelsea] },
  { id: 12, name: "سنيكرز منخفض", brand: "Prada", price: 2600, image: productImages.sneaker, category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.sneaker, productImages.sneaker, productImages.sneaker, productImages.sneaker] },
  { id: 13, name: "حذاء بروغ نحيف", brand: "Berluti", price: 4800, image: productImages.oxford, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: [productImages.oxford, productImages.brogue, productImages.oxford, productImages.oxford] },
  { id: 14, name: "حذاء لوفر سلسلة", brand: "Ferragamo", price: 3400, image: productImages.monk, category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.monk, productImages.monk, productImages.monk, productImages.monk] },
  { id: 15, name: "بوت صحراوي", brand: "Santoni", price: 4100, image: productImages.desert, category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.desert, productImages.desert, productImages.desert, productImages.desert] },
  { id: 16, name: "صندل جلدي مريح", brand: "Loro Piana", price: 2100, image: productImages.sandal, category: "صنادل فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.sandal, productImages.sandal, productImages.sandal, productImages.sandal] },
  { id: 17, name: "حذاء أوكسفورد أسود", brand: "Edward Green", price: 4500, image: productImages.brogue, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.brogue, productImages.oxford, productImages.brogue, productImages.brogue] },
  { id: 18, name: "حذاء كاجوال جلدي", brand: "Berluti", price: 3600, image: productImages.derby, category: "أحذية كاجوال", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.derby, productImages.derby, productImages.derby, productImages.derby] },
  { id: 19, name: "سنيكرز أبيض نقي", brand: "Prada", price: 2800, image: productImages.sneaker, category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.sneaker, productImages.sneaker, productImages.sneaker, productImages.sneaker] },
  { id: 20, name: "بوت تشيلسي بني", brand: "John Lobb", price: 5400, image: productImages.boot, category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44, 45], images: [productImages.boot, productImages.boot, productImages.boot, productImages.boot] },
  { id: 21, name: "حذاء مونك مزدوج", brand: "Ferragamo", price: 3900, image: productImages.monk, category: "أحذية رسمية", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.monk, productImages.monk, productImages.monk, productImages.monk] },
  { id: 22, name: "صندل كلاسيكي", brand: "Gucci", price: 2600, image: productImages.sandal, category: "صنادل فاخرة", description: desc, sizes: [40, 41, 42, 43], images: [productImages.sandal, productImages.sandal, productImages.sandal, productImages.sandal] },
  { id: 23, name: "حذاء رياضي فاخر", brand: "Berluti", price: 4200, image: productImages.sport, category: "أحذية رياضية فاخرة", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.sport, productImages.sport, productImages.sport, productImages.sport] },
  { id: 24, name: "بوت جلدي كلاسيكي", brand: "Church's", price: 3800, image: productImages.desert, category: "بوتات", description: desc, sizes: [40, 41, 42, 43, 44], images: [productImages.desert, productImages.desert, productImages.desert, productImages.desert] },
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
