import { useState }    from 'react'
import { useAniList }  from '../hooks/useAniList'
import { QUERIES }     from '../utils/anilist'
import AnimeGrid       from '../components/sections/AnimeGrid'
import PageHeader      from '../components/ui/PageHeader'

const SEASONS     = ['WINTER', 'SPRING', 'SUMMER', 'FALL']
const SEASON_ICON = { WINTER: '❄️', SPRING: '🌸', SUMMER: '☀️', FALL: '🍂' }
const currentYear = new Date().getFullYear()
const currentMon  = new Date().getMonth()
const defaultSeas = SEASONS[Math.floor(currentMon / 3)]

export default function SeasonalPage() {
  const [season, setSeason] = useState(defaultSeas)
  const [year,   setYear]   = useState(currentYear)

  const { data, loading } = useAniList(QUERIES.seasonal, { season, year }, [season, year])

  return (
    <main className="pt-24 min-h-screen" style={{ background: '#060310' }}>
      <PageHeader
        title="Seasonal Anime"
        subtitle="Browse anime by season and year"
        icon={SEASON_ICON[season]}
        color="#4C128A"
      />

      {/* Controls */}
      <div className="max-w-[1440px] mx-auto px-6 mb-8">
        <div
          className="flex flex-wrap items-center gap-4 p-5 rounded-2xl"
          style={{
            background: 'rgba(8,36,149,0.1)',
            border: '1px solid rgba(0,124,232,0.15)',
          }}
        >
          {/* Year nav */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setYear(y => y - 1)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all duration-200"
              style={{ background: 'rgba(146,28,192,0.2)', border: '1px solid rgba(146,28,192,0.3)' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(146,28,192,0.35)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(146,28,192,0.2)'}
            >←</button>
            <span
              className="font-display font-black text-2xl text-white min-w-[72px] text-center"
              style={{ letterSpacing: '0.08em' }}
            >
              {year}
            </span>
            <button
              onClick={() => setYear(y => Math.min(y + 1, currentYear))}
              disabled={year >= currentYear}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all duration-200 disabled:opacity-30"
              style={{ background: 'rgba(146,28,192,0.2)', border: '1px solid rgba(146,28,192,0.3)' }}
              onMouseEnter={e => { if (year < currentYear) e.currentTarget.style.background = 'rgba(146,28,192,0.35)' }}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(146,28,192,0.2)'}
            >→</button>
          </div>

          {/* Divider */}
          <div className="w-px h-8 hidden sm:block" style={{ background: 'rgba(255,255,255,0.1)' }} />

          {/* Season buttons */}
          <div className="flex flex-wrap gap-2">
            {SEASONS.map(s => (
              <button
                key={s}
                onClick={() => setSeason(s)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200"
                style={{
                  background: season === s
                    ? 'linear-gradient(135deg, #921CC0, #082495)'
                    : 'rgba(255,255,255,0.04)',
                  border: season === s
                    ? '1px solid rgba(15,211,242,0.3)'
                    : '1px solid rgba(255,255,255,0.08)',
                  color: season === s ? '#fff' : 'rgba(255,255,255,0.5)',
                  boxShadow: season === s ? '0 4px 20px rgba(146,28,192,0.4)' : 'none',
                  fontFamily: 'Outfit, sans-serif',
                }}
              >
                {SEASON_ICON[s]} {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <AnimeGrid
        animes={data?.Page?.media}
        loading={loading}
        columns="default"
      />
    </main>
  )
}
