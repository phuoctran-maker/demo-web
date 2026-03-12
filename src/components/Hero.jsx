export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-sand)]/50 via-[var(--color-cream)] to-[var(--color-sage)]/20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[var(--color-terracotta)]/10 blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-[var(--color-sage)]/20 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-terracotta)] font-medium mb-4">
          Bộ sưu tập 2025
        </p>
        <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-7xl font-medium text-[var(--color-charcoal)] leading-tight mb-6">
          Phong cách
          <br />
          <span className="italic text-[var(--color-terracotta)]">là câu chuyện của bạn</span>
        </h1>
        <p className="text-lg text-[var(--color-charcoal)]/70 max-w-xl mx-auto mb-10">
          Khám phá quần áo được chọn lọc kỹ — chất liệu cao cấp, kiểu dáng tinh tế, dành cho những ai yêu thích sự đơn giản mà sang trọng.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="#collections"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[var(--color-charcoal)] text-[var(--color-cream)] font-medium hover:bg-[var(--color-charcoal)]/90 transition-all hover:scale-105"
          >
            Xem bộ sưu tập
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#featured"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full border-2 border-[var(--color-charcoal)] text-[var(--color-charcoal)] font-medium hover:bg-[var(--color-charcoal)] hover:text-[var(--color-cream)] transition-all"
          >
            Sản phẩm nổi bật
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#collections" className="block w-8 h-8 rounded-full border-2 border-[var(--color-charcoal)]/30 flex items-center justify-center">
          <svg className="w-4 h-4 text-[var(--color-charcoal)]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </a>
      </div>
    </section>
  )
}
