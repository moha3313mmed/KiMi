import { Link } from 'react-router-dom';
import type { Product } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(
      {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        size: product.sizes[2] || product.sizes[0],
      },
      1
    );
    toast.success('تم الإضافة للسلة', { duration: 1500 });
  };

  return (
    <div className="product-card group relative">
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-square bg-[#0a0c12] rounded overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <h4 className="text-white font-semibold text-base mt-3">{product.name}</h4>
        <p className="text-white/50 text-sm mt-1">{product.brand}</p>
        <p className="text-[#e8c898] font-semibold text-lg mt-2">
          {product.price.toLocaleString()} ر.س
        </p>
      </Link>
      <button
        onClick={handleAddToCart}
        className="w-full mt-3 bg-[#c45c48] text-white py-2 rounded-md font-semibold text-sm opacity-0 translate-y-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[#d46c58]"
      >
        أضف للسلة
      </button>
    </div>
  );
}
