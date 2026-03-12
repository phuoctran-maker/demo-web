const products = [
  {
    id: 1,
    name: 'Áo blazer len cao cấp',
    price: '1.290.000',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'Mới',
  },
  {
    id: 2,
    name: 'Chân váy midi nhung',
    price: '890.000',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0e8b8?w=600&q=80',
  },
  {
    id: 3,
    name: 'Quần ống rộng linen',
    price: '650.000',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80',
    badge: 'Bán chạy',
  },
  {
    id: 4,
    name: 'Áo sơ mi oversize',
    price: '520.000',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&q=80',
  },
]

export default function Featured() {
  return (
    <section id="featured" className="py-20 md:py-28 bg-[var(--color-sand)]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-terracotta)] font-medium mb-2">
              Sản phẩm
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-medium text-[var(--color-charcoal)]">
              Nổi bật tuần này
            </h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[var(--color-charcoal)] font-medium hover:text-[var(--color-terracotta)] transition-colors"
          >
            Xem tất cả
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <a
              key={product.id}
              href="#"
              className="group block bg-[var(--color-cream)] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--color-sand)]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {product.badge && (
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[var(--color-charcoal)] text-[var(--color-cream)] text-xs font-medium uppercase tracking-wider">
                    {product.badge}
                  </span>
                )}
                <div className="absolute inset-0 bg-[var(--color-charcoal)]/0 group-hover:bg-[var(--color-charcoal)]/5 transition-colors" />
              </div>
              <div className="p-4 md:p-5">
                <h3 className="font-medium text-[var(--color-charcoal)] group-hover:text-[var(--color-terracotta)] transition-colors line-clamp-2">
                  {product.name}
                </h3>
                <p className="mt-1 text-[var(--color-terracotta)] font-semibold">
                  {product.price} ₫
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
