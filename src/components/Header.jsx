import { useState } from 'react'

const navLinks = [
  { label: 'Bộ sưu tập', href: '#collections' },
  { label: 'Sản phẩm', href: '#featured' },
  { label: 'Về chúng tôi', href: '#why' },
  { label: 'Liên hệ', href: '#newsletter' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-cream)]/90 backdrop-blur-md border-b border-[var(--color-sand)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="font-[family-name:var(--font-display)] text-xl md:text-2xl font-semibold text-[var(--color-charcoal)] tracking-tight">
          LUMIÈRE
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--color-charcoal)]/80 hover:text-[var(--color-terracotta)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-charcoal)] text-[var(--color-cream)] text-sm font-medium hover:bg-[var(--color-charcoal)]/90 transition-colors"
          >
            <span>Giỏ hàng</span>
            <span className="w-5 h-5 rounded-full bg-[var(--color-terracotta)] text-xs flex items-center justify-center">0</span>
          </button>
          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-[var(--color-sand)]"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-[var(--color-sand)] bg-[var(--color-cream)] py-4 px-4">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-2 text-[var(--color-charcoal)] hover:text-[var(--color-terracotta)]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="mt-2 w-full py-2 rounded-full bg-[var(--color-charcoal)] text-[var(--color-cream)] text-sm font-medium"
            >
              Giỏ hàng
            </button>
          </nav>
        </div>
      )}
    </header>
  )
}
