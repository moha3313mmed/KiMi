import { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface OrderItem {
  name: string;
  brand: string;
  image: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  number: string;
  date: string;
  status: 'processing' | 'shipped' | 'delivered';
  items: OrderItem[];
  total: number;
}

const orders: Order[] = [
  {
    id: 'ord-3',
    number: '#ORD-2026-003',
    date: '15 مايو 2026',
    status: 'processing',
    items: [
      { name: 'حذاء أوكسفورد كلاسيكي', brand: 'Berluti', image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=200&h=200&fit=crop', quantity: 1, price: 4500 },
      { name: 'بوت تشيلسي فاخر', brand: 'John Lobb', image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=200&h=200&fit=crop', quantity: 1, price: 5800 },
      { name: 'صندل جلدي فاخر', brand: 'Loro Piana', image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=200&h=200&fit=crop', quantity: 1, price: 2400 },
    ],
    total: 12700,
  },
  {
    id: 'ord-2',
    number: '#ORD-2026-002',
    date: '28 أبريل 2026',
    status: 'shipped',
    items: [
      { name: 'حذاء لوفر جلدي', brand: 'Gucci', image: 'https://images.unsplash.com/photo-1582897085656-c636d006a246?w=200&h=200&fit=crop', quantity: 1, price: 3200 },
      { name: 'حذاء مونك ستراب', brand: 'Ferragamo', image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=200&h=200&fit=crop', quantity: 1, price: 3800 },
    ],
    total: 7000,
  },
  {
    id: 'ord-1',
    number: '#ORD-2026-001',
    date: '10 أبريل 2026',
    status: 'delivered',
    items: [
      { name: 'سنيكرز فاخر جلدي', brand: 'Prada', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop', quantity: 1, price: 2900 },
      { name: 'حذاء دربي كلاسيكي', brand: 'Edward Green', image: 'https://images.unsplash.com/photo-1478186510433-7924ee0abeaa?w=200&h=200&fit=crop', quantity: 1, price: 4200 },
    ],
    total: 7100,
  },
];

const statusConfig = {
  processing: { label: 'قيد التجهيز', bg: 'rgba(255,193,7,0.15)', color: '#ffc107' },
  shipped: { label: 'تم الشحن', bg: 'rgba(115,103,254,0.15)', color: '#7367fe' },
  delivered: { label: 'تم التسليم', bg: 'rgba(84,202,146,0.15)', color: '#54ca92' },
};

export default function Orders() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!listRef.current) return;
    const cards = listRef.current.querySelectorAll('.order-card');
    gsap.from(cards, {
      y: 20, opacity: 0, duration: 0.4, stagger: 0.15, ease: 'power2.out',
    });
  }, []);

  return (
    <div className="bg-[#080a0f] min-h-screen pt-20">
      {/* Header */}
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 pt-10 pb-8">
        <h1 className="font-heading text-white text-3xl md:text-4xl font-bold">طلباتي</h1>
        <p className="text-white/60 text-base mt-2">تتبع طلباتك واطلع على حالتها</p>
      </div>

      {/* Orders List */}
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 pb-20" ref={listRef}>
        <div className="flex flex-col gap-6">
          {orders.map((order) => {
            const status = statusConfig[order.status];
            return (
              <div
                key={order.id}
                className="order-card bg-[#12141a] border border-[#191c24] rounded-lg p-5 md:p-6"
              >
                {/* Top Row */}
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold text-base">{order.number}</h3>
                    <p className="text-white/50 text-xs mt-1">{order.date}</p>
                  </div>
                  <span
                    className="px-3.5 py-1 rounded-full text-xs font-semibold"
                    style={{ backgroundColor: status.bg, color: status.color }}
                  >
                    {status.label}
                  </span>
                </div>

                {/* Divider */}
                <div className="h-px bg-white/[0.06] my-4" />

                {/* Items */}
                <div className="flex flex-wrap gap-4">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <img src={item.image} alt={item.name} className="w-[50px] h-[50px] rounded object-cover" />
                      <div>
                        <p className="text-white font-semibold text-sm">{item.name}</p>
                        <p className="text-white/50 text-xs">×{item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Row */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.06]">
                  <span className="text-white/50 text-sm">{order.items.length} منتجات</span>
                  <span className="text-[#e8c898] font-bold text-base">
                    {order.total.toLocaleString()} ر.س
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
