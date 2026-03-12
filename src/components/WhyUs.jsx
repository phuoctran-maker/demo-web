const points = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
      </svg>
    ),
    title: 'Chất liệu cao cấp',
    text: 'Vải được chọn lọc, nguồn gốc rõ ràng, êm ái và bền đẹp theo thời gian.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Giao hàng nhanh',
    text: 'Đơn hàng nội thành trong 24h, toàn quốc 2–4 ngày làm việc.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: 'Đổi trả dễ dàng',
    text: '30 ngày đổi trả miễn phí khi sản phẩm chưa qua sử dụng.',
  },
]

export default function WhyUs() {
  return (
    <section id="why" className="py-20 md:py-28 bg-[var(--color-charcoal)] text-[var(--color-cream)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-terracotta)] font-medium mb-2">
            Lý do chọn
          </p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-medium">
            LUMIÈRE
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10 md:gap-12">
          {points.map((item, i) => (
            <div key={i} className="text-center md:text-left">
              <div className="inline-flex md:flex items-center justify-center w-14 h-14 rounded-2xl bg-[var(--color-terracotta)]/20 text-[var(--color-terracotta)] mb-6">
                {item.icon}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-medium mb-3">
                {item.title}
              </h3>
              <p className="text-[var(--color-cream)]/80 text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
