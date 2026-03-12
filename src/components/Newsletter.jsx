import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <section id="newsletter" className="py-20 md:py-28 bg-[var(--color-sage)]/10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-sage)] font-medium mb-2">
          Đăng ký
        </p>
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-medium text-[var(--color-charcoal)] mb-4">
          Nhận tin mới & ưu đãi
        </h2>
        <p className="text-[var(--color-charcoal)]/70 mb-8">
          Để lại email để nhận thông báo bộ sưu tập mới, mã giảm giá và các sự kiện đặc biệt.
        </p>

        {sent ? (
          <p className="text-[var(--color-sage)] font-medium">
            Cảm ơn bạn! Chúng tôi sẽ gửi tin đến {email}.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email của bạn"
              required
              className="flex-1 px-4 py-3.5 rounded-full border-2 border-[var(--color-sand)] bg-white text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal)]/50 focus:outline-none focus:border-[var(--color-sage)]"
            />
            <button
              type="submit"
              className="px-6 py-3.5 rounded-full bg-[var(--color-charcoal)] text-[var(--color-cream)] font-medium hover:bg-[var(--color-charcoal)]/90 transition-colors whitespace-nowrap"
            >
              Đăng ký
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
