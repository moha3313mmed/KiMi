import { Link } from 'react-router-dom';

const quickLinks = [
  { label: 'أحذية رسمية', href: '/collection' },
  { label: 'أحذية كاجوال', href: '/collection' },
  { label: 'أحذية رياضية فاخرة', href: '/collection' },
  { label: 'بوتات', href: '/collection' },
  { label: 'صنادل', href: '/collection' },
  { label: 'جديدنا', href: '/collection' },
];

const serviceLinks = [
  'تواصل معنا',
  'سياسة الإرجاع',
  'الشحن والتوصيل',
  'الأسئلة الشائعة',
  'حماية المشتري',
];

export default function Footer() {
  return (
    <footer className="bg-[#06080c] border-t border-white/[0.06]" dir="rtl">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-[#e8c898] text-2xl font-bold mb-4">KAFOOT</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              وجهتك الأولى للأحذية الرجالية الفاخرة. نجمع بين الأصالة والموضة العصرية لتقديم تجربة تسوق استثنائية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              تسوق سريع
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-white/60 text-sm hover:text-[#c45c48] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              خدمة العملاء
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <span className="text-white/60 text-sm hover:text-[#c45c48] transition-colors duration-150 cursor-pointer">
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-5">
              انضم لنشرتنا
            </h4>
            <p className="text-white/50 text-sm mb-4">
              كن أول من يعلم بالعروض والتشكيلات الجديدة
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 bg-[#12141a] border border-[#191c24] rounded-r-md py-3 px-4 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#c45c48]"
              />
              <button className="bg-[#c45c48] text-white px-4 py-3 rounded-l-md font-semibold text-sm hover:bg-[#d46c58] transition-colors whitespace-nowrap">
                اشترك
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06] mt-12 pt-6 text-center">
          <p className="text-white/35 text-xs">
            KAFOOT 2026. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
