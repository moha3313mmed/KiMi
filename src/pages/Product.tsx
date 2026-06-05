import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getProductById, getRelatedProducts } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import ProductCard from '@/components/ProductCard';
import toast from 'react-hot-toast';

gsap.registerPlugin(ScrollTrigger);

export default function Product() {
  const { id } = useParams<{ id: string }>();
  const productId = parseInt(id || '1');
  const product = getProductById(productId);
  const related = getRelatedProducts(productId);
  const addItem = useCartStore((s) => s.addItem);
  const openDrawer = useCartStore((s) => s.openDrawer);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);

  const infoRef = useRef<HTMLDivElement>(null);
  const relatedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setSelectedSize(null);
      setQuantity(1);
    }
  }, [productId, product]);

  useEffect(() => {
    if (infoRef.current) {
      gsap.from(infoRef.current.children, {
        y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
      });
    }
  }, [productId]);

  useEffect(() => {
    if (!relatedRef.current) return;
    gsap.from(relatedRef.current.querySelectorAll('.product-card'), {
      y: 30, opacity: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out',
      scrollTrigger: { trigger: relatedRef.current, start: 'top 80%' },
    });
  }, [related]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#080a0f] flex items-center justify-center">
        <p className="text-white/50 text-xl">المنتج غير موجود</p>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      toast.error('الرجاء اختيار المقاس أولاً', { duration: 2000 });
      return;
    }
    addItem(
      {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        size: selectedSize,
      },
      quantity
    );
    toast.success('تم الإضافة للسلة', { duration: 1500 });
    openDrawer();
  };

  return (
    <div className="bg-[#080a0f] min-h-screen pt-16">
      {/* Breadcrumb */}
      <div className="bg-[#0a0c12] border-b border-white/[0.06] py-4 px-6 md:px-12">
        <div className="flex items-center gap-2 text-sm">
          <Link to="/" className="text-[#e8c898]">الرئيسية</Link>
          <span className="text-white/30">/</span>
          <Link to="/collection" className="text-[#e8c898]">التشكيلة</Link>
          <span className="text-white/30">/</span>
          <span className="text-white">{product.name}</span>
        </div>
      </div>

      {/* Product Detail */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          {/* Gallery */}
          <div>
            <div className="aspect-square bg-[#0a0c12] rounded-lg overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-200"
              />
            </div>
            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-md overflow-hidden border-2 transition-colors ${
                    i === selectedImage ? 'border-[#c45c48]' : 'border-transparent hover:border-white/30'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div ref={infoRef}>
            <span className="text-[#c45c48] text-sm font-semibold uppercase tracking-wider">
              {product.brand}
            </span>
            <h1 className="font-heading text-white text-3xl md:text-4xl font-bold mt-2">
              {product.name}
            </h1>
            <p className="text-[#e8c898] font-semibold text-2xl mt-4">
              {product.price.toLocaleString()} ر.س
            </p>
            <div className="h-px bg-white/10 my-6" />
            <p className="text-white/70 text-base leading-relaxed">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="mt-6">
              <h4 className="text-white font-semibold text-sm mb-3">اختر المقاس</h4>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-md border font-semibold text-sm transition-colors ${
                      selectedSize === size
                        ? 'bg-[#c45c48] border-[#c45c48] text-white'
                        : 'bg-[#12141a] border-[#191c24] text-white/80 hover:border-[#c45c48]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-6">
              <h4 className="text-white font-semibold text-sm mb-3">الكمية</h4>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 bg-[#12141a] border border-[#191c24] rounded-md text-white/60 hover:text-white flex items-center justify-center"
                >
                  −
                </button>
                <span className="text-white font-semibold text-base w-10 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="w-10 h-10 bg-[#12141a] border border-[#191c24] rounded-md text-white/60 hover:text-white flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              className="w-full mt-8 bg-[#c45c48] text-white py-4 rounded-lg font-bold text-base hover:bg-[#d46c58] hover:-translate-y-0.5 transition-all"
            >
              أضف للسلة
            </button>

            {/* Extra Info */}
            <div className="flex flex-wrap gap-6 mt-6 text-white/50 text-sm">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8" />
                </svg>
                الشحن المجاني
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                إرجاع خلال 14 يوم
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                جودة مضمونة
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="bg-[#0a0c12] py-16 px-6 md:px-12">
          <div className="max-w-[1400px] mx-auto" ref={relatedRef}>
            <h2 className="font-heading text-white text-2xl md:text-3xl font-semibold mb-8">
              قد يعجبك أيضاً
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
