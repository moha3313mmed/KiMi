import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useCartStore } from '@/store/cartStore';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  zip: string;
}

export default function Checkout() {
  const { items, totalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>({
    fullName: '', phone: '', email: '', city: '', address: '', zip: '',
  });
  const [showConfirm, setShowConfirm] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (items.length === 0 && !showConfirm) {
      // navigate('/collection');
    }
  }, [items, showConfirm, navigate]);

  useEffect(() => {
    if (showConfirm && modalRef.current && overlayRef.current) {
      gsap.from(overlayRef.current, { opacity: 0, duration: 0.2 });
      gsap.from(modalRef.current, { scale: 0.9, opacity: 0, duration: 0.3, ease: 'power2.out' });
    }
  }, [showConfirm]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.phone || !form.city || !form.address) return;
    setShowConfirm(true);
    clearCart();
  };

  const inputClass =
    'w-full bg-[#12141a] border border-[#191c24] rounded-lg py-3.5 px-4 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#c45c48] transition-colors';

  return (
    <div className="bg-[#080a0f] min-h-screen pt-20">
      {/* Header */}
      <div className="bg-[#0a0c12] py-12 md:py-16 text-center">
        <h1 className="font-heading text-white text-3xl md:text-4xl font-bold">إتمام الطلب</h1>
        <p className="text-white/60 text-base mt-2">
          أكمل بياناتك لنقوم بتوصيل طلبك في أسرع وقت
        </p>
      </div>

      <div className="max-w-[1100px] mx-auto px-6 md:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-10">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Info */}
            <div>
              <h3 className="font-heading text-white text-lg font-semibold mb-5">البيانات الشخصية</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white font-semibold text-sm mb-2 block">الاسم الكامل *</label>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="محمد العلي"
                    value={form.fullName}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-white font-semibold text-sm mb-2 block">رقم الهاتف *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="05XXXXXXXX"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-white font-semibold text-sm mb-2 block">البريد الإلكتروني</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="example@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="font-heading text-white text-lg font-semibold mb-5">عنوان التوصيل</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-white font-semibold text-sm mb-2 block">المدينة *</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="الرياض"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-white font-semibold text-sm mb-2 block">العنوان التفصيلي *</label>
                  <textarea
                    name="address"
                    placeholder="حي النزهة، شارع الملك فهد، عمارة 12"
                    value={form.address}
                    onChange={handleChange}
                    required
                    rows={3}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-white font-semibold text-sm mb-2 block">الرمز البريدي</label>
                  <input
                    type="text"
                    name="zip"
                    placeholder="12345"
                    value={form.zip}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          </form>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 self-start">
            <div className="bg-[#12141a] border border-[#191c24] rounded-lg p-6 md:p-8">
              <h3 className="font-heading text-white text-lg font-semibold mb-5">ملخص الطلب</h3>

              <div className="space-y-4 max-h-[300px] overflow-y-auto mb-5">
                {items.map((item) => (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-3 pb-4 border-b border-white/[0.06]">
                    <img src={item.image} alt={item.name} className="w-[60px] h-[60px] rounded object-cover" />
                    <div className="flex-1">
                      <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                      <p className="text-white/50 text-xs">{item.brand}</p>
                      <p className="text-white/40 text-xs">×{item.quantity}</p>
                    </div>
                    <span className="text-[#e8c898] font-semibold text-sm">
                      {(item.price * item.quantity).toLocaleString()} ر.س
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-3 border-t border-white/10">
                <div className="flex justify-between">
                  <span className="text-white/70 text-sm">المجموع الفرعي</span>
                  <span className="text-white font-semibold text-sm">{totalPrice().toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70 text-sm">الشحن</span>
                  <span className="text-[#54ca92] font-semibold text-sm">مجاني</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-white/10">
                  <span className="text-white font-bold text-base">الإجمالي</span>
                  <span className="text-[#e8c898] font-bold text-lg">{totalPrice().toLocaleString()} ر.س</span>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
                className="w-full bg-[#c45c48] text-white py-4 rounded-lg font-bold text-base mt-6 hover:bg-[#d46c58] transition-colors"
              >
                تأكيد الطلب
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirm && (
        <>
          <div ref={overlayRef} className="fixed inset-0 bg-black/70 z-[300]" />
          <div className="fixed inset-0 z-[301] flex items-center justify-center px-4">
            <div ref={modalRef} className="bg-[#12141a] rounded-xl p-10 max-w-[420px] w-full text-center">
              <div className="w-20 h-20 rounded-full bg-[rgba(84,202,146,0.15)] flex items-center justify-center mx-auto">
                <svg className="w-10 h-10 text-[#54ca92]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-heading text-white text-2xl font-bold mt-5">تم تأكيد طلبك!</h3>
              <p className="text-white/60 text-sm mt-3">
                شكراً لك على طلبك. سنتواصل معك قريباً لتأكيد التفاصيل وتوصيل طلبك.
              </p>
              <p className="text-[#e8c898] font-semibold text-sm mt-4">
                رقم الطلب: #ORD-2026-{String(Math.floor(Math.random() * 900) + 100)}
              </p>
              <button
                onClick={() => navigate('/')}
                className="bg-[#c45c48] text-white px-8 py-3 rounded-lg font-semibold text-sm mt-6 hover:bg-[#d46c58] transition-colors"
              >
                العودة للرئيسية
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
