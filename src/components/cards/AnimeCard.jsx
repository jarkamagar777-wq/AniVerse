import { useState } from 'react'
import { useApp } from '../../context/AppContext'

export default function AnimeCard({ anime, rank, style = {} }) {
  const { openAnime } = useApp()
  const [hovered, setHovered] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)

  const title  = anime.title?.english || anime.title?.romaji || 'Unknown'
  const score  = anime.averageScore
  const accent = anime.coverImage?.color || '#921CC0'

  return (
    <div
      onClick={() => openAnime(anime.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="anime-card relative cursor-pointer rounded-2xl overflow-hidden group"
      style={{
        background: '#0d0a2a',
        border: hovered
          ? `1px solid ${accent}66`
          : '1px solid rgba(76,18,138,0.2)',
        boxShadow: hovered
          ? `0 20px 48px rgba(0,0,0,0.7), 0 0 0 1px ${accent}22, 0 0 30px ${accent}22`
          : '0 4px 16px rgba(0,0,0,0.4)',
        ...style,
      }}
    >
      {/* Rank badge */}
      {rank && (
        <div
          className="absolute top-2.5 left-2.5 z-20 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs text-white"
          style={{
            background: rank <= 3
              ? 'linear-gradient(135deg, #921CC0, #082495)'
              : 'rgba(6,3,16,0.8)',
            border: rank <= 3
              ? '1px solid rgba(15,211,242,0.4)'
              : '1px solid rgba(76,18,138,0.3)',
            backdropFilter: 'blur(8px)',
            fontFamily: 'Orbitron, sans-serif',
          }}
        >
          {rank <= 3 ? ['🥇','🥈','🥉'][rank-1] : `#${rank}`}
        </div>
      )}

      {/* Cover image container */}
      <div className="relative overflow-hidden" style={{ paddingTop: '142%' }}>
        {/* Skeleton */}
        {!imgLoaded && (
          <div className="skeleton absolute inset-0" />
        )}

        {/* Image */}
        <img
          src={anime.coverImage?.extraLarge}
          alt={title}
          onLoad={() => setImgLoaded(true)}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700"
          style={{
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
            opacity: imgLoaded ? 1 : 0,
          }}
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: 'linear-gradient(to top, rgba(6,3,16,1) 0%, rgba(6,3,16,0.4) 50%, transparent 100%)',
            opacity: hovered ? 0.95 : 0.8,
          }}
        />

        {/* Score badge */}
        {score && (
          <div
            className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1 px-2 py-1 rounded-lg"
            style={{
              background: 'rgba(6,3,16,0.8)',
              border: '1px solid rgba(15,211,242,0.25)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span style={{ color: '#0FD3F2', fontSize: 10 }}>★</span>
            <span className="text-white font-bold" style={{ fontSize: 11, fontFamily: 'Orbitron, sans-serif' }}>
              {(score / 10).toFixed(1)}
            </span>
          </div>
        )}

        {/* Hover genre overlay */}
        <div
          className="absolute inset-0 z-10 p-3 flex flex-col justify-end transition-opacity duration-300"
          style={{ opacity: hovered ? 1 : 0 }}
        >
          <div className="flex flex-wrap gap-1 mb-2">
            {anime.genres?.slice(0, 2).map(g => (
              <span
                key={g}
                className="px-2 py-0.5 rounded-md text-white font-medium"
                style={{
                  background: 'rgba(8,36,149,0.7)',
                  border: '1px solid rgba(0,124,232,0.4)',
                  fontSize: 9,
                  backdropFilter: 'blur(4px)',
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                {g}
              </span>
            ))}
          </div>
          {anime.episodes && (
            <span className="text-xs" style={{ color: 'rgba(226,232,240,0.7)', fontFamily: 'Outfit, sans-serif' }}>
              {anime.episodes} eps · {anime.format || 'TV'}
            </span>
          )}
        </div>

        {/* Bottom glow accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
            opacity: hovered ? 1 : 0,
          }}
        />
      </div>

      {/* Info section */}
      <div className="p-3">
        <h3
          className="font-semibold leading-snug transition-colors duration-300 line-clamp-2"
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontSize: 12.5,
            color: hovered ? '#fff' : 'rgba(226,232,240,0.88)',
          }}
        >
          {title}
        </h3>
        {anime.seasonYear && (
          <p className="mt-1" style={{ color: 'rgba(255,255,255,0.3)', fontSize: 10.5, fontFamily: 'Outfit, sans-serif' }}>
            {anime.season} {anime.seasonYear}
          </p>
        )}
      </div>

      {/* Hover border top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, #0FD3F2, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </div>
  )
}
