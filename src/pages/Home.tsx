import { useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { categories, featuredProducts, brands } from '@/data/products';
import ProductCard from '@/components/ProductCard';

gsap.registerPlugin(ScrollTrigger);

/* ─── Floating Visuals for Hero ─── */
function FloatingVisuals() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const shapes = containerRef.current.querySelectorAll<SVGElement>('.v-shape');
    const tweens: gsap.core.Tween[] = [];

    shapes.forEach((shape, i) => {
      const speed = 0.3 + Math.random() * 0.5;
      const range = 20 + Math.random() * 40;
      const offsetX = Math.random() * Math.PI * 2;
      const offsetY = Math.random() * Math.PI * 2;
      const baseX = parseFloat(shape.getAttribute('data-x') || '0');
      const baseY = parseFloat(shape.getAttribute('data-y') || '0');

      const tween = gsap.to(shape, {
        x: baseX + Math.sin(offsetX) * range,
        y: baseY + Math.cos(offsetY) * range,
        duration: 1 / speed,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: i * 0.2,
      });
      tweens.push(tween);
    });

    return () => { tweens.forEach((t) => t.kill()); };
  }, []);

  const shapes = [
    { x: 10, y: 20, s: 80, color: '#c45c48', type: 'circle' },
    { x: 75, y: 15, s: 60, color: '#e8c898', type: 'rect' },
    { x: 25, y: 60, s: 100, color: '#ced7e4', type: 'circle' },
    { x: 85, y: 55, s: 50, color: '#c45c48', type: 'rect' },
    { x: 50, y: 35, s: 70, color: '#e8c898', type: 'circle' },
    { x: 65, y: 80, s: 45, color: '#ced7e4', type: 'circle' },
    { x: 15, y: 85, s: 55, color: '#c45c48', type: 'rect' },
    { x: 90, y: 30, s: 65, color: '#e8c898', type: 'circle' },
    { x: 40, y: 75, s: 40, color: '#ced7e4', type: 'rect' },
  ];

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {shapes.map((sh, i) => (
        <div
          key={i}
          className="v-shape absolute"
          data-x={sh.x}
          data-y={sh.y}
          style={{
            right: `${sh.x}%`,
            top: `${sh.y}%`,
            width: `${sh.s}px`,
            height: `${sh.s}px`,
            opacity: 0.2,
          }}
        >
          {sh.type === 'circle' ? (
            <div className="w-full h-full rounded-full" style={{ backgroundColor: sh.color }} />
          ) : (
            <div className="w-full h-full rounded-sm" style={{ backgroundColor: sh.color }} />
          )}
        </div>
      ))}
    </div>
  );
}

/* ─── Brand Ticker ─── */
function BrandTicker() {
  const text = brands.join(' — ') + ' — ';
  return (
    <div className="w-full h-[60px] bg-white/[0.03] border-y border-white/[0.08] overflow-hidden flex items-center">
      <div className="ticker-animation flex whitespace-nowrap">
        <span className="text-white/50 text-sm font-normal uppercase tracking-wider px-4">
          {text}{text}
        </span>
        <span className="text-white/50 text-sm font-normal uppercase tracking-wider px-4">
          {text}{text}
        </span>
      </div>
    </div>
  );
}

/* ─── Category Carousel (3D Scroll) ─── */
function CategoryCarousel() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const navigate = useNavigate();

  useEffect(() => {
    if (!sectionRef.current || !cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll<HTMLDivElement>('.cat-card');
    if (cards.length === 0) return;

    // total cards: 
    const spacing = Math.PI / 4;
    const rotRange = 60;
    const backDepth = -500;
    const frontDepth = 150;
    const xRange = 250;
    const farOpacity = 0.3;
    const farScale = 0.7;

    const quickSetters = Array.from(cards).map((card) => ({
      x: gsap.quickTo(card, 'x', { duration: 0.5 }),
      rotateY: gsap.quickTo(card, 'rotateY', { duration: 0.5 }),
      z: gsap.quickTo(card, 'z', { duration: 0.5 }),
      scale: gsap.quickTo(card, 'scale', { duration: 0.5 }),
      opacity: gsap.quickTo(card, 'opacity', { duration: 0.8 }),
    }));

    const wrap = (value: number, min: number, max: number) => {
      const range = max - min;
      return ((((value - min) % range) + range) % range) + min;
    };

    const mapRange = (value: number, inMin: number, inMax: number, outMin: number, outMax: number) => {
      return outMin + ((value - inMin) / (inMax - inMin)) * (outMax - outMin);
    };

    let driftSpeed = 0.3;
    let isInteracting = false;

    const update = () => {
      if (!isInteracting) {
        scrollPosRef.current += driftSpeed * 0.02;
      }

      cards.forEach((_, i) => {
        const angle = wrap(i * spacing + scrollPosRef.current, -Math.PI, Math.PI);
        const rotY = mapRange(angle, -Math.PI, Math.PI, -rotRange, rotRange);
        const z = mapRange(angle, -Math.PI, Math.PI, backDepth, frontDepth);
        const xPct = mapRange(angle, -Math.PI, Math.PI, -xRange / 2, xRange / 2);
        const opacity = mapRange(angle, -Math.PI, 0, farOpacity, 1);
        const scale = mapRange(angle, -Math.PI, 0, farScale, 1);

        quickSetters[i].x(xPct);
        quickSetters[i].rotateY(rotY);
        quickSetters[i].z(z);
        quickSetters[i].scale(scale);
        quickSetters[i].opacity(opacity);
      });
    };

    const tickerFn = () => update();
    gsap.ticker.add(tickerFn);

    const handleWheel = (e: WheelEvent) => {
      isInteracting = true;
      scrollPosRef.current += e.deltaY * 0.002;
      clearTimeout((handleWheel as any)._t);
      (handleWheel as any)._t = setTimeout(() => { isInteracting = false; }, 500);
    };

    const handleDrag = (e: MouseEvent) => {
      if (e.buttons !== 1) return;
      isInteracting = true;
      scrollPosRef.current += e.movementX * 0.005;
    };

    const el = sectionRef.current;
    el.addEventListener('wheel', handleWheel, { passive: true });
    el.addEventListener('mousemove', handleDrag);

    return () => {
      gsap.ticker.remove(tickerFn);
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('mousemove', handleDrag);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-gradient-to-b from-[#080a0f] to-[#0d1018] pt-20 pb-10 overflow-hidden relative"
      style={{ perspective: '1200px' }}
    >
      <h2 className="font-heading text-white text-4xl md:text-5xl font-semibold text-right px-8 md:px-12 mb-10">
        استكشف تشكيلتنا
      </h2>

      <div
        ref={cardsRef}
        className="relative flex items-center justify-center"
        style={{ height: 'calc(100vh - 250px)', transformStyle: 'preserve-3d' }}
      >
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="cat-card absolute cursor-pointer group"
            style={{
              width: '260px',
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'hidden',
            }}
            onClick={() => navigate('/collection')}
          >
            <div className="bg-[#12141a] rounded-lg overflow-hidden shadow-xl transition-shadow group-hover:shadow-2xl">
              <div className="h-[220px] overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h4 className="text-white font-semibold text-base">{cat.name}</h4>
                <p className="text-white/50 text-sm mt-1">{cat.count} منتج</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── Promo Banner ─── */
function PromoBanner() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    gsap.from(contentRef.current.children, {
      x: 40,
      opacity: 0,
      duration: 0.6,
      stagger: 0.15,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
      },
    });
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[400px] md:h-[500px] overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1560343090-f0409e92791a?w=1920&h=800&fit=crop"
        alt="عرض خاص"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/60 to-black/30" />
      <div
        ref={contentRef}
        className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 max-w-[500px] px-4"
      >
        <span className="text-[#c45c48] text-sm font-semibold uppercase tracking-wider">
          عرض خاص
        </span>
        <h3 className="font-heading text-white text-3xl md:text-4xl font-semibold leading-tight mt-3">
          خصم 25% على تشكيلة الأحذية الرسمية
        </h3>
        <p className="text-white/70 text-base mt-4">
          استفد من العرض المحدود — تسري العروض حتى نهاية الشهر
        </p>
        <Link
          to="/collection"
          className="inline-block mt-6 btn-outline"
        >
          اكتشف العرض
        </Link>
      </div>
    </section>
  );
}

/* ─── Featured Products with Floating Animation ─── */
function FeaturedProducts() {
  const gridRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;

    // Entrance animation
    gsap.from(titleRef.current?.children || [], {
      y: 30,
      opacity: 0,
      duration: 0.5,
      ease: 'power2.out',
      scrollTrigger: { trigger: titleRef.current, start: 'top 80%' },
    });

    const cards = gridRef.current.querySelectorAll('.product-card');
    gsap.from(cards, {
      y: 40,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: { trigger: gridRef.current, start: 'top 80%' },
    });

    // Floating animation
    const row1 = Array.from(cards).slice(0, 4);
    const row2 = Array.from(cards).slice(4, 8);

    const t1 = gsap.to(row1, {
      y: -8,
      duration: 2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.15,
    });

    const t2 = gsap.to(row2, {
      y: -6,
      duration: 2.3,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      stagger: 0.1,
      delay: 0.3,
    });

    return () => { t1.kill(); t2.kill(); };
  }, []);

  return (
    <section className="bg-[#080a0f] py-20 md:py-24 section-padding">
      <div className="max-w-[1400px] mx-auto">
        <div ref={titleRef} className="mb-12">
          <h2 className="font-heading text-white text-3xl md:text-5xl font-semibold">
            منتجات مميزة
          </h2>
          <p className="text-white/60 text-base mt-2">
            اخترنا لك أجود الأحذية من أشهر الماركات العالمية
          </p>
        </div>
        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Hero Section ─── */
function HeroSection() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });
    tl.from(titleRef.current, { y: 40, opacity: 0, duration: 0.6, ease: 'power2.out' })
      .from(subtitleRef.current, { y: 40, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.45')
      .from(btnRef.current, { y: 40, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.45');
    return () => { tl.kill(); };
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden">
      {/* Background image (no video, use image for reliability) */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=1920&h=1080&fit=crop"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <FloatingVisuals />

      <div className="relative z-10 px-8 md:px-16 pb-20 md:pb-24 max-w-[600px]">
        <h1
          ref={titleRef}
          className="font-heading text-white text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
        >
          أناقة تبدأ من خطوة
        </h1>
        <p
          ref={subtitleRef}
          className="text-white/75 text-base md:text-xl mt-4 leading-relaxed"
        >
          تشكيلة فاخرة من أجود أنواع الأحذية الرجالية، تجمّع بين الأصالة والموضة العصرية
        </p>
        <Link
          ref={btnRef}
          to="/collection"
          className="inline-block mt-6 btn-primary"
        >
          تصفّح التشكيلة
        </Link>
      </div>
    </section>
  );
}

/* ─── Home Page ─── */
export default function Home() {
  return (
    <div className="bg-[#080a0f]">
      <HeroSection />
      <BrandTicker />
      <CategoryCarousel />
      <PromoBanner />
      <FeaturedProducts />
    </div>
  );
}
