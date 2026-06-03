import { useCartStore } from '@/store/cartStore';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const { items, isOpen, closeDrawer, removeItem, updateQuantity, totalPrice } = useCartStore();
  const navigate = useNavigate();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-[199] transition-opacity duration-200"
        onClick={closeDrawer}
      />
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[420px] bg-[#12141a] border-r border-[#191c24] z-[200] overflow-y-auto transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ transform: isOpen ? 'translateX(0)' : 'translateX(100%)' }}
      >
        <div className="flex items-center justify-between p-6 border-b border-[#191c24]">
          <h3 className="font-heading text-xl font-semibold text-white">سلة المشتريات</h3>
          <button
            onClick={closeDrawer}
            className="text-white/60 hover:text-white text-xl transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="p-4" style={{ minHeight: 'calc(100vh - 280px)' }}>
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full py-20">
              <svg className="w-16 h-16 text-white/20 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-white/50 font-semibold text-base">سلة المشتريات فارغة</p>
              <p className="text-white/35 text-sm mt-1">أضف منتجات لتظهر هنا</p>
            </div>
          ) : (
            <div className="space-y-3">
              {items.map((item) => (
                <div key={`${item.productId}-${item.size}`} className="flex gap-3 p-3 border-b border-white/5">
                  <img src={item.image} alt={item.name} className="w-[60px] h-[60px] rounded object-cover" />
                  <div className="flex-1">
                    <h4 className="text-white font-semibold text-sm">{item.name}</h4>
                    <p className="text-white/50 text-xs">{item.brand}</p>
                    <p className="text-white/40 text-xs">مقاس {item.size}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)}
                          className="w-7 h-7 bg-[#191c24] rounded text-white/60 hover:text-white text-sm flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="text-white text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)}
                          className="w-7 h-7 bg-[#191c24] rounded text-white/60 hover:text-white text-sm flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[#e8c898] font-semibold text-sm">
                        {item.price.toLocaleString()} ر.س
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId, item.size)}
                    className="text-white/30 hover:text-[#ff4444] transition-colors self-start"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-[#191c24] bg-[#12141a]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-white font-semibold">المجموع</span>
              <span className="text-[#e8c898] font-bold text-lg">
                {totalPrice().toLocaleString()} ر.س
              </span>
            </div>
            <button
              onClick={() => { closeDrawer(); navigate('/checkout'); }}
              className="w-full bg-[#c45c48] text-white py-3.5 rounded-lg font-bold text-sm hover:bg-[#d46c58] transition-colors"
            >
              إتمام الطلب
            </button>
            <button
              onClick={closeDrawer}
              className="w-full border border-[#191c24] text-white/70 py-3 rounded-lg font-semibold text-sm mt-2 hover:border-[#c45c48] transition-colors"
            >
              مواصلة التسوق
            </button>
          </div>
        )}
      </div>
    </>
  );
}
