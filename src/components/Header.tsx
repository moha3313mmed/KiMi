import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { totalItems, openDrawer } = useCartStore();
  const location = useLocation();
  const cartCount = totalItems();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 w-full h-16 z-[100] flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080a0f]/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <div className="flex items-center gap-8">
        <Link to="/" className="font-heading text-[#e8c898] text-xl font-bold">
          KAFOOT
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          {[
            { path: '/', label: 'الرئيسية' },
            { path: '/collection', label: 'التشكيلة' },
            { path: '/orders', label: 'طلباتي' },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-sm font-normal transition-colors duration-150 ${
                isActive(item.path)
                  ? 'text-[#e8c898]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <button
        onClick={openDrawer}
        className="relative text-white/80 hover:text-white transition-colors"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        {cartCount > 0 && (
          <span className="absolute -top-1.5 -left-1.5 w-[18px] h-[18px] bg-[#c45c48] rounded-full flex items-center justify-center text-[10px] font-bold text-white">
            {cartCount}
          </span>
        )}
      </button>
    </header>
  );
}
