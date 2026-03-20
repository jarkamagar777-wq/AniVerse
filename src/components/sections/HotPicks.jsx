import { useState } from 'react'
import { useAniList } from '../../hooks/useAniList'
import { QUERIES } from '../../utils/anilist'
import { useApp } from '../../context/AppContext'
import SectionHeader from '../ui/SectionHeader'

function HotPickCard({ anime, index }) {
  const { openAnime } = useApp()
  const [hovered, setHovered] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const title = anime.title?.english || anime.title?.romaji || ''
  const score = anime.averageScore
  const color = anime.coverImage?.color || '#082495'
  const desc  = (anime.description || '').replace(/<[^>]*>/g, '').slice(0, 110) + '...'

  return (
    <div
      onClick={() => openAnime(anime.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-pointer animate-fade-in"
      style={{
        background: '#0d0a2a',
        border: hovered ? `1px solid ${color}55` : '1px solid rgba(76,18,138,0.2)',
        boxShadow: hovered
          ? `0 24px 56px rgba(0,0,0,0.7), 0 0 40px ${color}22`
          : '0 8px 24px rgba(0,0,0,0.5)',
        transform: hovered ? 'translateY(-8px)' : 'translateY(0)',
        transition: 'all 0.35s cubic-bezier(0.4,0,0.2,1)',
        animationDelay: `${index * 80}ms`,
      }}
    >
      {/* Banner image top */}
      <div className="relative h-40 overflow-hidden">
        {!imgLoaded && <div className="skeleton absolute inset-0" />}
        <img
          src={anime.bannerImage || anime.coverImage?.extraLarge}
          alt=""
          onLoad={() => setImgLoaded(true)}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
            opacity: imgLoaded ? 1 : 0,
            filter: 'saturate(1.2) brightness(0.7)',
          }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, #0d0a2a 0%, rgba(13,10,42,0.2) 100%)' }}
        />
        {/* Hot badge */}
        <div
          className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
          style={{
            background: 'linear-gradient(135deg, rgba(146,28,192,0.9), rgba(8,36,149,0.9))',
            border: '1px solid rgba(15,211,242,0.3)',
            color: '#fff',
            fontFamily: 'Orbitron, sans-serif',
            backdropFilter: 'blur(8px)',
          }}
        >
          🔥 #{index + 1} HOT
        </div>
        {score && (
          <div
            className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg"
            style={{
              background: 'rgba(6,3,16,0.85)',
              border: '1px solid rgba(15,211,242,0.25)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span style={{ color: '#0FD3F2', fontSize: 10 }}>★</span>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 11, fontFamily: 'Orbitron, sans-serif' }}>
              {(score / 10).toFixed(1)}
            </span>
          </div>
        )}
      </div>

      {/* Cover + Info row */}
      <div className="flex gap-4 p-4">
        <div className="relative flex-shrink-0">
          <div
            className="absolute -inset-[1px] rounded-xl"
            style={{ background: `linear-gradient(135deg, ${color}, #007CE8)`, opacity: hovered ? 1 : 0.5, transition: 'opacity 0.3s' }}
          />
          <img
            src={anime.coverImage?.extraLarge}
            alt={title}
            className="relative w-16 rounded-xl object-cover"
            style={{ height: 90 }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className="font-bold text-sm leading-snug mb-1.5 line-clamp-2"
            style={{ color: hovered ? '#fff' : 'rgba(226,232,240,0.9)', fontFamily: 'Outfit, sans-serif', transition: 'color 0.3s' }}
          >
            {title}
          </h3>
          <div className="flex flex-wrap gap-1 mb-2">
            {anime.genres?.slice(0, 2).map(g => (
              <span
                key={g}
                className="px-2 py-0.5 rounded-md text-xs"
                style={{
                  background: 'rgba(8,36,149,0.25)',
                  border: '1px solid rgba(0,124,232,0.25)',
                  color: '#007CE8',
                  fontFamily: 'Outfit, sans-serif',
                }}
              >{g}</span>
            ))}
          </div>
          <p className="text-xs leading-relaxed line-clamp-2" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Outfit, sans-serif' }}>
            {desc}
          </p>
        </div>
      </div>

      {/* Bottom action */}
      <div
        className="mx-4 mb-4 py-2.5 rounded-xl text-center text-xs font-bold tracking-wider uppercase transition-all duration-300"
        style={{
          background: hovered
            ? 'linear-gradient(135deg, rgba(146,28,192,0.4), rgba(8,36,149,0.4))'
            : 'rgba(8,36,149,0.15)',
          border: hovered
            ? '1px solid rgba(15,211,242,0.3)'
            : '1px solid rgba(0,124,232,0.2)',
          color: hovered ? '#0FD3F2' : '#007CE8',
          fontFamily: 'Orbitron, sans-serif',
        }}
      >
        View Details →
      </div>

      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${color}, #0FD3F2, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </div>
  )
}

export default function HotPicks() {
  const { data, loading } = useAniList(QUERIES.hotPicks, { page: 1, perPage: 6 }, [])
  const animes = data?.Page?.media || []

  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(146,28,192,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(0,124,232,0.05) 0%, transparent 60%)',
        }}
      />
      {/* Horizontal divider lines */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(146,28,192,0.3), rgba(0,124,232,0.3), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,124,232,0.3), rgba(15,211,242,0.3), transparent)' }} />

      <div className="relative max-w-[1440px] mx-auto px-6">
        {/* Header with fire decoration */}
        <div className="flex items-center gap-4 mb-8">
          <div
            className="w-1 rounded-full flex-shrink-0"
            style={{ height: 42, background: 'linear-gradient(180deg, #921CC0, #007CE8, #0FD3F2)' }}
          />
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase"
                style={{
                  background: 'linear-gradient(135deg, rgba(146,28,192,0.2), rgba(8,36,149,0.2))',
                  border: '1px solid rgba(146,28,192,0.35)',
                  color: '#921CC0',
                  fontFamily: 'Orbitron, sans-serif',
                }}
              >
                🔥 This Week
              </span>
            </div>
            <h2
              className="font-display font-black leading-none"
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                letterSpacing: '0.03em',
                background: 'linear-gradient(135deg, #921CC0 0%, #007CE8 50%, #0FD3F2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              HOT PICKS
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Outfit, sans-serif' }}>
              What everyone is watching right now
            </p>
          </div>

          {/* Live indicator */}
          <div className="ml-auto flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: 'rgba(146,28,192,0.1)', border: '1px solid rgba(146,28,192,0.25)' }}>
            <span className="animate-pulse inline-block w-2 h-2 rounded-full" style={{ background: '#921CC0' }} />
            <span className="text-xs font-semibold" style={{ color: '#921CC0', fontFamily: 'Orbitron, sans-serif' }}>LIVE</span>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {loading
            ? Array(6).fill(0).map((_, i) => (
                <div key={i} className="rounded-2xl overflow-hidden animate-fade-in" style={{ background: '#0d0a2a', animationDelay: `${i * 60}ms` }}>
                  <div className="skeleton h-40" />
                  <div className="p-4 space-y-3">
                    <div className="skeleton h-4 rounded w-3/4" />
                    <div className="skeleton h-3 rounded w-full" />
                    <div className="skeleton h-10 rounded-xl" />
                  </div>
                </div>
              ))
            : animes.map((anime, i) => (
                <HotPickCard key={anime.id} anime={anime} index={i} />
              ))
          }
        </div>
      </div>
    </section>
  )
}
