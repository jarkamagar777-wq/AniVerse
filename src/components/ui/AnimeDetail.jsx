import { useState, useEffect } from 'react'
import { useAniList } from '../../hooks/useAniList'
import { QUERIES } from '../../utils/anilist'
import { useApp } from '../../context/AppContext'

function TabBtn({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-5 py-2.5 text-sm font-semibold capitalize transition-all duration-200 relative"
      style={{
        fontFamily: 'Outfit, sans-serif',
        color: active ? '#0FD3F2' : 'rgba(255,255,255,0.4)',
        borderBottom: active ? '2px solid #0FD3F2' : '2px solid transparent',
        background: 'none',
        border: 'none',
        borderBottom: active ? '2px solid #0FD3F2' : '2px solid transparent',
      }}
    >
      {label}
    </button>
  )
}

function StatBox({ icon, label, value }) {
  return (
    <div
      className="flex flex-col items-center justify-center p-4 rounded-2xl text-center"
      style={{
        background: 'rgba(8,36,149,0.12)',
        border: '1px solid rgba(0,124,232,0.15)',
      }}
    >
      <span className="text-2xl mb-1">{icon}</span>
      <span
        className="font-black text-xl text-white mb-0.5"
        style={{ fontFamily: 'Orbitron, sans-serif' }}
      >
        {value || '—'}
      </span>
      <span
        className="text-xs uppercase tracking-widest"
        style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Outfit, sans-serif' }}
      >
        {label}
      </span>
    </div>
  )
}

export default function AnimeDetail() {
  const { selectedId, closeAnime, openAnime } = useApp()
  const { data, loading } = useAniList(QUERIES.detail, { id: selectedId }, [selectedId])
  const [tab, setTab] = useState('overview')

  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden'
      setTab('overview')
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [selectedId])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeAnime() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [closeAnime])

  if (!selectedId) return null

  const anime = data?.Media
  const title = anime?.title?.english || anime?.title?.romaji || ''
  const color = anime?.coverImage?.color || '#082495'
  const desc  = (anime?.description || '').replace(/<[^>]*>/g, '')

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center animate-fade-in"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(16px)' }}
    >
      {/* Backdrop click */}
      <div className="absolute inset-0" onClick={closeAnime} />

      {/* Panel */}
      <div
        className="relative w-full max-w-[1060px] modal-enter"
        style={{
          maxHeight: '92vh',
          borderRadius: '28px 28px 0 0',
          background: '#08061e',
          border: '1px solid rgba(146,28,192,0.2)',
          borderBottom: 'none',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Top accent */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] z-10"
          style={{ background: 'linear-gradient(90deg, #921CC0, #082495, #007CE8, #0FD3F2)' }}
        />

        {/* Banner */}
        <div className="relative h-56 flex-shrink-0 overflow-hidden">
          {anime?.bannerImage ? (
            <img
              src={anime.bannerImage}
              alt=""
              className="w-full h-full object-cover"
              style={{ filter: 'saturate(1.3) brightness(0.4)' }}
            />
          ) : anime?.coverImage?.extraLarge ? (
            <img
              src={anime.coverImage.extraLarge}
              alt=""
              className="w-full h-full object-cover object-top"
              style={{ filter: 'blur(8px) saturate(1.4) brightness(0.3)', transform: 'scale(1.1)' }}
            />
          ) : (
            <div className="w-full h-full" style={{ background: `linear-gradient(135deg, ${color}40, #060310)` }} />
          )}
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(to bottom, transparent 0%, #08061e 100%)` }}
          />
          <div
            className="absolute inset-0"
            style={{ background: `radial-gradient(ellipse at 15% 80%, ${color}25 0%, transparent 55%)` }}
          />

          {/* Close btn */}
          <button
            onClick={closeAnime}
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full flex items-center justify-center text-white text-lg transition-all duration-200"
            style={{
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(146,28,192,0.6)'; e.currentTarget.style.borderColor = 'rgba(146,28,192,0.4)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,0,0,0.6)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
          >✕</button>

          {/* Cover + Title at bottom of banner */}
          <div className="absolute bottom-0 left-0 right-0 px-6 pb-4 flex items-end gap-5">
            {anime?.coverImage?.extraLarge && (
              <div className="relative flex-shrink-0">
                <div
                  className="absolute -inset-[2px] rounded-2xl"
                  style={{ background: `linear-gradient(135deg, ${color}, #007CE8, #0FD3F2)` }}
                />
                <img
                  src={anime.coverImage.extraLarge}
                  alt={title}
                  className="relative w-[90px] rounded-2xl object-cover"
                  style={{ height: 120, boxShadow: '0 16px 40px rgba(0,0,0,0.8)' }}
                />
              </div>
            )}
            {loading ? (
              <div className="space-y-2 flex-1">
                <div className="skeleton h-8 w-3/4 rounded-xl" />
                <div className="skeleton h-4 w-1/2 rounded" />
              </div>
            ) : (
              <div className="flex-1 min-w-0">
                <h2
                  className="font-display font-black leading-none mb-1"
                  style={{
                    fontSize: 'clamp(1.6rem, 3.5vw, 2.8rem)',
                    letterSpacing: '0.02em',
                    color: '#fff',
                    textShadow: `0 0 40px ${color}66`,
                  }}
                >
                  {title}
                </h2>
                {anime?.title?.native && (
                  <p className="text-sm" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Outfit, sans-serif' }}>
                    {anime.title.native}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto flex-1 px-6 pb-6">
          {loading ? (
            <div className="py-8 space-y-4">
              <div className="grid grid-cols-5 gap-3">
                {Array(5).fill(0).map((_, i) => <div key={i} className="skeleton h-20 rounded-2xl" />)}
              </div>
              <div className="skeleton h-4 rounded w-full" />
              <div className="skeleton h-4 rounded w-5/6" />
              <div className="skeleton h-4 rounded w-4/6" />
            </div>
          ) : anime ? (
            <>
              {/* Stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 my-5">
                <StatBox icon="⭐" label="Score"      value={anime.averageScore ? `${(anime.averageScore / 10).toFixed(1)}` : null} />
                <StatBox icon="📺" label="Episodes"   value={anime.episodes} />
                <StatBox icon="⏱"  label="Duration"   value={anime.duration ? `${anime.duration}m` : null} />
                <StatBox icon="👥" label="Popularity"  value={anime.popularity ? `${(anime.popularity / 1000).toFixed(0)}K` : null} />
                <StatBox icon="📅" label="Year"        value={anime.seasonYear} />
              </div>

              {/* Tabs */}
              <div
                className="flex gap-1 mb-5"
                style={{ borderBottom: '1px solid rgba(146,28,192,0.15)' }}
              >
                {['overview', 'characters', 'related'].map(t => (
                  <TabBtn key={t} label={t} active={tab === t} onClick={() => setTab(t)} />
                ))}
              </div>

              {/* Overview */}
              {tab === 'overview' && (
                <div className="animate-fade-in space-y-5">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    {anime.genres?.map(g => (
                      <span
                        key={g}
                        className="px-3 py-1 rounded-lg text-xs font-semibold"
                        style={{
                          background: `${color}18`,
                          border: `1px solid ${color}35`,
                          color,
                          fontFamily: 'Outfit, sans-serif',
                        }}
                      >
                        {g}
                      </span>
                    ))}
                    {anime.format && (
                      <span
                        className="px-3 py-1 rounded-lg text-xs font-semibold"
                        style={{
                          background: 'rgba(0,124,232,0.15)',
                          border: '1px solid rgba(0,124,232,0.3)',
                          color: '#007CE8',
                          fontFamily: 'Outfit, sans-serif',
                        }}
                      >
                        {anime.format}
                      </span>
                    )}
                    {anime.status && (
                      <span
                        className="px-3 py-1 rounded-lg text-xs font-semibold"
                        style={{
                          background: anime.status === 'RELEASING'
                            ? 'rgba(15,211,242,0.1)'
                            : 'rgba(255,255,255,0.05)',
                          border: `1px solid ${anime.status === 'RELEASING' ? 'rgba(15,211,242,0.3)' : 'rgba(255,255,255,0.1)'}`,
                          color: anime.status === 'RELEASING' ? '#0FD3F2' : 'rgba(255,255,255,0.5)',
                          fontFamily: 'Outfit, sans-serif',
                        }}
                      >
                        {anime.status}
                      </span>
                    )}
                  </div>

                  <p
                    className="leading-relaxed text-sm"
                    style={{ color: 'rgba(226,232,240,0.7)', fontFamily: 'Outfit, sans-serif', lineHeight: 1.8 }}
                  >
                    {desc}
                  </p>

                  {anime.studios?.nodes?.[0] && (
                    <div>
                      <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Outfit, sans-serif' }}>Studio</p>
                      <p className="font-semibold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>{anime.studios.nodes[0].name}</p>
                    </div>
                  )}

                  {/* Tags */}
                  {anime.tags?.filter(t => !t.isMediaSpoiler).length > 0 && (
                    <div>
                      <p className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Outfit, sans-serif' }}>Tags</p>
                      <div className="flex flex-wrap gap-2">
                        {anime.tags.filter(t => !t.isMediaSpoiler).slice(0, 12).map(tag => (
                          <span
                            key={tag.name}
                            className="px-2.5 py-1 rounded-lg text-xs"
                            style={{
                              background: 'rgba(8,36,149,0.15)',
                              border: '1px solid rgba(76,18,138,0.2)',
                              color: 'rgba(226,232,240,0.55)',
                              fontFamily: 'Outfit, sans-serif',
                            }}
                          >
                            {tag.name}
                            <span style={{ color: 'rgba(255,255,255,0.25)', marginLeft: 4 }}>{tag.rank}%</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Characters */}
              {tab === 'characters' && (
                <div className="animate-fade-in grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
                  {anime.characters?.nodes?.map((char) => (
                    <div key={char.name.full} className="text-center group">
                      <div className="relative mx-auto mb-2" style={{ width: 72, height: 72 }}>
                        <div
                          className="absolute -inset-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ background: `linear-gradient(135deg, #921CC0, #007CE8)` }}
                        />
                        <img
                          src={char.image?.medium}
                          alt={char.name.full}
                          className="relative w-full h-full rounded-full object-cover"
                          style={{ border: '2px solid rgba(76,18,138,0.3)' }}
                        />
                      </div>
                      <p
                        className="text-xs leading-tight font-medium"
                        style={{ color: 'rgba(226,232,240,0.7)', fontFamily: 'Outfit, sans-serif' }}
                      >
                        {char.name.full}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Related */}
              {tab === 'related' && (
                <div className="animate-fade-in grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                  {anime.recommendations?.nodes?.filter(n => n.mediaRecommendation).map(n => {
                    const r = n.mediaRecommendation
                    return (
                      <div
                        key={r.id}
                        onClick={() => openAnime(r.id)}
                        className="rounded-xl overflow-hidden cursor-pointer transition-all duration-300 group"
                        style={{
                          background: '#0d0a2a',
                          border: '1px solid rgba(76,18,138,0.2)',
                        }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.borderColor = 'rgba(0,124,232,0.4)' }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'rgba(76,18,138,0.2)' }}
                      >
                        <img
                          src={r.coverImage?.large}
                          alt={r.title?.romaji}
                          className="w-full object-cover"
                          style={{ aspectRatio: '2/3' }}
                        />
                        <div className="p-2">
                          <p className="text-xs font-semibold leading-tight text-white line-clamp-2" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            {r.title?.romaji}
                          </p>
                          {r.averageScore && (
                            <p className="text-xs mt-1" style={{ color: '#0FD3F2' }}>
                              ★ {(r.averageScore / 10).toFixed(1)}
                            </p>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  )
}
