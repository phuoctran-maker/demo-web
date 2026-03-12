const collections = [
  {
    id: 1,
    title: 'Nữ',
    subtitle: 'Áo & Váy',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
    href: '#',
    accent: 'var(--color-terracotta)',
  },
  {
    id: 2,
    title: 'Nam',
    subtitle: 'Áo & Quần',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800&q=80',
    href: '#',
    accent: 'var(--color-sage)',
  },
  {
    id: 3,
    title: 'Phụ kiện',
    subtitle: 'Túi & Giày',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    href: '#',
    accent: 'var(--color-gold)',
  },
]

export default function Collections() {
  return (
    <section id="collections" className="py-20 md:py-28 bg-[var(--color-cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-terracotta)] font-medium mb-2">
            Khám phá
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-medium text-[var(--color-charcoal)]">
            Bộ sưu tập
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {collections.map((col) => (
            <a
              key={col.id}
              href={col.href}
              className="group relative block overflow-hidden rounded-2xl aspect-[3/4] bg-[var(--color-sand)]"
            >
              <img
                src={col.image}
                alt={col.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to top, ${col.accent}40, transparent 50%)` }}
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <span className="text-[var(--color-cream)]/90 text-sm font-medium uppercase tracking-wider">
                  {col.subtitle}
                </span>
                <span className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-medium text-white">
                  {col.title}
                </span>
                <span className="mt-2 inline-flex items-center gap-2 text-white/90 text-sm font-medium group-hover:gap-3 transition-all">
                  Xem thêm
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
