import { useState, useEffect, useRef } from 'react'
import { useApp } from '../../context/AppContext'
import SearchBar from '../ui/SearchBar'

const NAV_LINKS = [
  { label: 'Home',      page: 'home'     },
  { label: 'Trending',  page: 'trending' },
  { label: 'Popular',   page: 'popular'  },
  { label: 'Top Rated', page: 'toprated' },
  { label: 'Seasonal',  page: 'seasonal' },
]

export default function Navbar() {
  const { page, navigate } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: scrolled
            ? 'rgba(6,3,16,0.92)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(146,28,192,0.18)'
            : '1px solid transparent',
          boxShadow: scrolled
            ? '0 4px 32px rgba(8,36,149,0.25)'
            : 'none',
        }}
      >
        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, #921CC0, #007CE8, #0FD3F2, transparent)' }}
        />

        <div className="max-w-[1440px] mx-auto px-6 flex items-center gap-6 h-[72px]">

          {/* ── Logo ── */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-3 flex-shrink-0 group"
          >
            <div
              className="relative w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-white text-lg"
              style={{
                background: 'linear-gradient(135deg, #921CC0, #4C128A, #082495)',
                boxShadow: '0 0 20px rgba(146,28,192,0.5), 0 0 40px rgba(0,124,232,0.2)',
              }}
            >
              <span className="relative z-10">A</span>
              {/* Spinning ring */}
              <div
                className="absolute inset-[-3px] rounded-xl border border-transparent animate-spin-slow"
                style={{ borderTopColor: '#0FD3F2', borderRightColor: '#921CC0' }}
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="font-display font-black text-xl tracking-[0.15em] gradient-text-full"
              >
                ANIVERSE
              </span>
              <span className="text-[9px] tracking-[0.25em] uppercase" style={{ color: '#007CE8' }}>
                Discover · Explore
              </span>
            </div>
          </button>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden lg:flex items-center gap-5 flex-1 justify-center">
            {NAV_LINKS.map(({ label, page: p }) => (
              <button
                key={p}
                onClick={() => navigate(p)}
                className="nav-link relative px-5 py-2 rounded-lg text-sm font-semibold tracking-wide transition-all duration-300"
                style={{
                  color: page === p ? '#0FD3F2' : 'rgba(226,232,240,0.65)',
                  background: page === p ? 'rgba(15,211,242,0.08)' : 'transparent',
                  fontFamily: 'Outfit, sans-serif',
                }}
                onMouseEnter={e => { if (page !== p) e.currentTarget.style.color = '#fff' }}
                onMouseLeave={e => { if (page !== p) e.currentTarget.style.color = 'rgba(226,232,240,0.65)' }}
              >
                {page === p && (
                  <span
                    className="absolute inset-0 rounded-lg"
                    style={{
                      background: 'linear-gradient(135deg, rgba(146,28,192,0.12), rgba(0,124,232,0.12))',
                      border: '1px solid rgba(15,211,242,0.2)',
                    }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </div>

          {/* ── Search Bar ── */}
          <div className="flex-1 lg:flex-none lg:w-72">
            <SearchBar compact />
          </div>

          {/* ── Mobile menu btn ── */}
          <button
            className="lg:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMobileOpen(o => !o)}
          >
            {[0,1,2].map(i => (
              <span
                key={i}
                className="block w-6 h-0.5 rounded transition-all duration-300"
                style={{ background: '#007CE8' }}
              />
            ))}
          </button>
        </div>

        {/* ── Mobile Nav ── */}
        {mobileOpen && (
          <div
            className="lg:hidden animate-slide-down px-6 pb-4 pt-2 flex flex-col gap-1"
            style={{ background: 'rgba(6,3,16,0.97)', borderTop: '1px solid rgba(146,28,192,0.15)' }}
          >
            {NAV_LINKS.map(({ label, page: p }) => (
              <button
                key={p}
                onClick={() => { navigate(p); setMobileOpen(false) }}
                className="text-left px-4 py-3 rounded-lg text-sm font-semibold"
                style={{ color: page === p ? '#0FD3F2' : 'rgba(226,232,240,0.7)', background: page === p ? 'rgba(15,211,242,0.08)' : 'transparent' }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}
