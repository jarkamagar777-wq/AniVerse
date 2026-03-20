import { useState, useEffect } from 'react'
import { useAniList } from '../../hooks/useAniList'
import { QUERIES } from '../../utils/anilist'
import { useApp } from '../../context/AppContext'

export default function Hero() {
  const { openAnime } = useApp()
  const { data, loading } = useAniList(QUERIES.trending, { page: 1, perPage: 6 }, [])
  const [cur, setCur]   = useState(0)
  const [out, setOut]   = useState(false)

  const animes = data?.Page?.media || []

  useEffect(() => {
    if (!animes.length) return
    const t = setInterval(() => {
      setOut(true)
      setTimeout(() => { setCur(c => (c + 1) % animes.length); setOut(false) }, 500)
    }, 7000)
    return () => clearInterval(t)
  }, [animes.length])

  if (loading || !animes.length) return <HeroSkeleton />

  const anime = animes[cur]
  const title = anime.title?.english || anime.title?.romaji || ''
  const desc  = (anime.description || '').replace(/<[^>]*>/g, '').slice(0, 210) + '...'
  const color = anime.coverImage?.color || '#082495'

  return (
    <section className="relative h-screen min-h-[680px] overflow-hidden">
      {/* ── Background banner ── */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ opacity: out ? 0 : 1 }}
      >
        <img
          src={anime.bannerImage || anime.coverImage?.extraLarge}
          alt=""
          className="w-full h-full object-cover object-top"
          style={{ filter: 'saturate(1.2) brightness(0.45)' }}
        />
      </div>

      {/* ── Gradient overlays ── */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(6,3,16,0.97) 40%, rgba(6,3,16,0.55) 80%, rgba(6,3,16,0.2) 100%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #060310 0%, transparent 50%)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(6,3,16,0.6) 0%, transparent 18%)' }} />

      {/* ── Dynamic color glow from anime accent ── */}
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[400px] animate-pulse-glow"
        style={{
          background: `radial-gradient(ellipse at bottom left, ${color}30 0%, transparent 70%)`,
          filter: 'blur(40px)',
          transition: 'background 1s ease',
          pointerEvents: 'none',
        }}
      />
      <div
        className="absolute top-1/3 right-0 w-[400px] h-[400px]"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,124,232,0.08) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 flex items-center">
        <div
          className="max-w-2xl"
          style={{
            opacity: out ? 0 : 1,
            transform: out ? 'translateY(24px)' : 'translateY(0)',
            transition: 'all 0.55s cubic-bezier(0.4,0,0.2,1)',
          }}
        >
          {/* Badges */}
          <div className="flex items-center flex-wrap gap-2 mb-5">
            <span
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase"
              style={{
                background: 'linear-gradient(135deg, rgba(146,28,192,0.3), rgba(8,36,149,0.3))',
                border: '1px solid rgba(146,28,192,0.4)',
                color: '#921CC0',
                fontFamily: 'Orbitron, sans-serif',
              }}
            >
              <span className="animate-pulse inline-block w-1.5 h-1.5 rounded-full bg-[#921CC0]" />
              Live Trending
            </span>
            {anime.genres?.slice(0, 3).map(g => (
              <span
                key={g}
                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(8,36,149,0.2)',
                  border: '1px solid rgba(0,124,232,0.25)',
                  color: '#007CE8',
                  fontFamily: 'Outfit, sans-serif',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {g}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="font-display font-black leading-[0.92] mb-5"
            style={{
              fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
              letterSpacing: '0.01em',
              background: 'linear-gradient(135deg, #ffffff 0%, rgba(226,232,240,0.85) 60%, #007CE8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textShadow: 'none',
            }}
          >
            {title}
          </h1>

          {/* Meta info */}
          <div className="flex items-center flex-wrap gap-4 mb-5">
            {anime.averageScore && (
              <div className="flex items-center gap-1.5">
                <span style={{ color: '#0FD3F2' }}>★</span>
                <span
                  className="font-black text-white"
                  style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 13 }}
                >
                  {(anime.averageScore / 10).toFixed(1)}
                </span>
              </div>
            )}
            {anime.episodes && (
              <span className="text-sm" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Outfit, sans-serif' }}>
                📺 {anime.episodes} Episodes
              </span>
            )}
            {anime.studios?.nodes?.[0] && (
              <span className="text-sm" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'Outfit, sans-serif' }}>
                🏢 {anime.studios.nodes[0].name}
              </span>
            )}
            {anime.nextAiringEpisode && (
              <span
                className="px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(15,211,242,0.1)',
                  border: '1px solid rgba(15,211,242,0.3)',
                  color: '#0FD3F2',
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                EP {anime.nextAiringEpisode.episode} airing soon
              </span>
            )}
          </div>

          {/* Description */}
          <p
            className="mb-8 leading-relaxed"
            style={{
              color: 'rgba(226,232,240,0.6)',
              fontFamily: 'Outfit, sans-serif',
              fontSize: 15,
              maxWidth: 520,
            }}
          >
            {desc}
          </p>

          {/* CTA Buttons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => openAnime(anime.id)}
              className="flex items-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-white text-base transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #921CC0, #082495)',
                boxShadow: '0 8px 32px rgba(146,28,192,0.45), 0 0 0 1px rgba(15,211,242,0.1)',
                fontFamily: 'Outfit, sans-serif',
                letterSpacing: '0.03em',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = '0 16px 48px rgba(146,28,192,0.6), 0 0 30px rgba(0,124,232,0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(146,28,192,0.45), 0 0 0 1px rgba(15,211,242,0.1)'
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Explore Now
            </button>

            <button
              onClick={() => openAnime(anime.id)}
              className="flex items-center gap-2.5 px-6 py-4 rounded-2xl font-semibold text-base transition-all duration-300"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(0,124,232,0.3)',
                color: 'rgba(226,232,240,0.85)',
                fontFamily: 'Outfit, sans-serif',
                backdropFilter: 'blur(12px)',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(0,124,232,0.12)'
                e.currentTarget.style.borderColor = 'rgba(15,211,242,0.4)'
                e.currentTarget.style.color = '#fff'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                e.currentTarget.style.borderColor = 'rgba(0,124,232,0.3)'
                e.currentTarget.style.color = 'rgba(226,232,240,0.85)'
              }}
            >
              + Watchlist
            </button>
          </div>
        </div>

        {/* ── Floating cover art ── */}
        <div
          className="absolute right-[6%] bottom-[8%] animate-float"
          style={{
            opacity: out ? 0 : 1,
            transition: 'opacity 0.5s ease',
          }}
        >
          <div className="relative">
            {/* Glow behind cover */}
            <div
              className="absolute -inset-4 rounded-3xl blur-2xl"
              style={{
                background: `linear-gradient(135deg, ${color}60, rgba(0,124,232,0.4))`,
                opacity: 0.7,
              }}
            />
            {/* Border gradient */}
            <div
              className="absolute -inset-[2px] rounded-3xl"
              style={{ background: 'linear-gradient(135deg, #921CC0, #007CE8, #0FD3F2)' }}
            />
            <img
              src={anime.coverImage?.extraLarge}
              alt={title}
              className="relative rounded-3xl object-cover"
              style={{
                width: 'clamp(130px, 13vw, 210px)',
                boxShadow: '0 40px 80px rgba(0,0,0,0.8)',
              }}
            />
          </div>
        </div>
      </div>

      {/* ── Slide indicators ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {animes.map((_, i) => (
          <button
            key={i}
            onClick={() => { setOut(true); setTimeout(() => { setCur(i); setOut(false) }, 300) }}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === cur ? 28 : 8,
              height: 8,
              background: i === cur
                ? 'linear-gradient(90deg, #921CC0, #0FD3F2)'
                : 'rgba(255,255,255,0.2)',
            }}
          />
        ))}
      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #060310 0%, transparent 100%)' }}
      />
    </section>
  )
}

function HeroSkeleton() {
  return (
    <section className="relative h-screen min-h-[680px]" style={{ background: '#060310' }}>
      <div className="absolute inset-0 skeleton opacity-20" />
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-6 flex items-center">
        <div className="max-w-2xl w-full space-y-5">
          <div className="skeleton h-7 w-48 rounded-full" />
          <div className="skeleton h-20 w-full rounded-2xl" />
          <div className="skeleton h-5 w-64 rounded" />
          <div className="skeleton h-14 w-80 rounded" />
          <div className="flex gap-4">
            <div className="skeleton h-14 w-40 rounded-2xl" />
            <div className="skeleton h-14 w-36 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
