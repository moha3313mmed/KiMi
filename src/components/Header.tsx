import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '@/store/cartStore';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, openDrawer } = useCartStore();
  const location = useLocation();
  const cartCount = totalItems();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      setMobileMenuOpen(false);
      prevPathRef.current = location.pathname;
    }
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { path: '/', label: 'الرئيسية' },
    { path: '/collection', label: 'التشكيلة' },
    { path: '/orders', label: 'طلباتي' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 w-full h-16 z-[100] flex items-center justify-between px-6 md:px-12 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#080a0f]/90 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="flex items-center gap-8">
          <Link to="/" className="font-heading text-[#e8c898] text-xl font-bold">
            KAFOOT
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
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

        <div className="flex items-center gap-4">
          <button
            onClick={openDrawer}
            className="relative text-white/80 hover:text-white transition-colors"
            aria-label="سلة المشتريات"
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white/80 hover:text-white transition-colors"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {mobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/60 z-[90] md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
          <nav className="fixed top-16 right-0 w-full bg-[#080a0f]/95 backdrop-blur-xl border-b border-white/5 z-[95] md:hidden">
            <div className="flex flex-col py-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-6 py-3 text-base font-medium transition-colors duration-150 ${
                    isActive(item.path)
                      ? 'text-[#e8c898] bg-white/5'
                      : 'text-white/75 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </>
      )}
    </>
  );
}
