import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products, categories, brands } from '@/data/products';
import ProductCard from '@/components/ProductCard';

gsap.registerPlugin(ScrollTrigger);

export default function Collection() {
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [activeBrands, setActiveBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const itemsPerPage = 12;

  const toggleCategory = (cat: string) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
    setCurrentPage(1);
  };

  const toggleBrand = (brand: string) => {
    setActiveBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
    setCurrentPage(1);
  };

  let filtered = products;

  if (activeCategories.length > 0) {
    filtered = filtered.filter((p) => activeCategories.includes(p.category));
  }
  if (activeBrands.length > 0) {
    filtered = filtered.filter((p) => activeBrands.includes(p.brand));
  }
  filtered = filtered.filter(
    (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  if (sortBy === 'price-asc') {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.product-card');
    gsap.from(cards, {
      y: 30,
      opacity: 0,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.out',
    });
  }, [currentPage, filtered.length]);

  return (
    <div className="bg-[#080a0f] min-h-screen pt-20">
      {/* Hero */}
      <div className="bg-[#12141a] py-16 md:py-20 section-padding">
        <h1 className="font-heading text-white text-3xl md:text-5xl font-bold">التشكيلة</h1>
        <p className="text-white/60 text-base mt-2">
          استكشف مجموعتنا الواسعة من الأحذية الرجالية الفاخرة
        </p>
        <div className="flex items-center gap-2 mt-4 text-sm">
          <Link to="/" className="text-[#e8c898]">الرئيسية</Link>
          <span className="text-white/30">/</span>
          <span className="text-white/40">التشكيلة</span>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8">
          {/* Sidebar Filters */}
          <aside className="space-y-8">
            <div>
              <h3 className="text-white font-semibold text-base mb-5">فلترة المنتجات</h3>

              {/* Categories */}
              <div className="mb-6">
                <h4 className="text-white/80 font-semibold text-sm mb-3">التصنيف</h4>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <label 
                      key={cat.id} 
                      className="flex items-center gap-2.5 cursor-pointer group"
                      onClick={() => toggleCategory(cat.name)}
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          activeCategories.includes(cat.name)
                            ? 'bg-[#c45c48] border-[#c45c48]'
                            : 'border-[#191c24] group-hover:border-[#c45c48]/50'
                        }`}
                      >
                        {activeCategories.includes(cat.name) && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-white/70 text-sm">{cat.name}</span>
                      <span className="text-white/40 text-xs mr-auto">({cat.count})</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div className="mb-6">
                <h4 className="text-white/80 font-semibold text-sm mb-3">الماركة</h4>
                <div className="space-y-2">
                  {brands.map((brand) => (
                    <label 
                      key={brand} 
                      className="flex items-center gap-2.5 cursor-pointer group"
                      onClick={() => toggleBrand(brand)}
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          activeBrands.includes(brand)
                            ? 'bg-[#c45c48] border-[#c45c48]'
                            : 'border-[#191c24] group-hover:border-[#c45c48]/50'
                        }`}
                      >
                        {activeBrands.includes(brand) && (
                          <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-white/70 text-sm">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <h4 className="text-white/80 font-semibold text-sm mb-3">السعر</h4>
                <div className="flex items-center gap-2 text-white/50 text-xs mb-2">
                  <span>{priceRange[0]} ر.س</span>
                  <span className="mr-auto">{priceRange[1]} ر.س</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={10000}
                  step={100}
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full h-1.5 bg-[#191c24] rounded-full appearance-none cursor-pointer accent-[#c45c48]"
                />
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div>
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-white/50 text-sm">
                عرض {filtered.length} منتج
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#12141a] border border-[#191c24] rounded-md py-2 px-3 text-white text-sm focus:outline-none focus:border-[#c45c48]"
              >
                <option value="newest">الأحدث</option>
                <option value="price-asc">السعر: من الأقل للأعلى</option>
                <option value="price-desc">السعر: من الأعلى للأقل</option>
              </select>
            </div>

            {/* Grid */}
            <div ref={gridRef} className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {paginated.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-20">
                <p className="text-white/50 text-lg">لا توجد منتجات مطابقة للفلاتر المحددة</p>
                <button
                  onClick={() => {
                    setActiveCategories([]);
                    setActiveBrands([]);
                    setPriceRange([0, 10000]);
                  }}
                  className="mt-4 text-[#c45c48] hover:underline"
                >
                  إعادة ضبط الفلاتر
                </button>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-10 h-10 bg-[#12141a] border border-[#191c24] rounded-md flex items-center justify-center text-white/70 hover:bg-[#191c24] disabled:opacity-30 transition-colors"
                >
                  ›
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-md flex items-center justify-center text-sm font-semibold transition-colors ${
                      page === currentPage
                        ? 'bg-[#c45c48] text-white'
                        : 'bg-[#12141a] border border-[#191c24] text-white/70 hover:bg-[#191c24]'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-10 h-10 bg-[#12141a] border border-[#191c24] rounded-md flex items-center justify-center text-white/70 hover:bg-[#191c24] disabled:opacity-30 transition-colors"
                >
                  ‹
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
