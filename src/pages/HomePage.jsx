import Hero       from '../components/sections/Hero'
import StatsBar   from '../components/sections/StatsBar'
import HotPicks   from '../components/sections/HotPicks'
import AnimeGrid  from '../components/sections/AnimeGrid'
import GenreCloud from '../components/sections/GenreCloud'
import { useAniList } from '../hooks/useAniList'
import { QUERIES }    from '../utils/anilist'
import { useApp }     from '../context/AppContext'
import SearchBar      from '../components/ui/SearchBar'

export default function HomePage() {
  const { navigate } = useApp()
  const { data: trendData, loading: trendLoading } = useAniList(QUERIES.trending,  { page: 1, perPage: 12 }, [])
  const { data: popData,   loading: popLoading }   = useAniList(QUERIES.popular,   { page: 1, perPage: 12 }, [])
  const { data: topData,   loading: topLoading }   = useAniList(QUERIES.topRated,  { page: 1, perPage: 12 }, [])

  return (
    <main>
      <Hero />

      {/* Hero search - large centered below hero */}
      <div
        className="relative py-12"
        style={{
          background: 'linear-gradient(180deg, #060310 0%, rgba(8,36,149,0.05) 50%, #060310 100%)',
        }}
      >
        {/* Decorative glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(146,28,192,0.06) 0%, transparent 70%)',
          }}
        />
        <div className="relative max-w-[1440px] mx-auto px-6">
          <p
            className="text-center text-sm font-semibold mb-5 uppercase tracking-[0.2em]"
            style={{ color: 'rgba(0,124,232,0.7)', fontFamily: 'Orbitron, sans-serif' }}
          >
            Search 21,000+ Anime
          </p>
          <SearchBar large />
        </div>
      </div>

      <StatsBar />

      <HotPicks />

      <div
        style={{
          background: 'linear-gradient(180deg, #060310 0%, rgba(8,36,149,0.03) 50%, #060310 100%)',
        }}
      >
        <AnimeGrid
          title="Trending Now"
          subtitle="Most watched anime this week"
          badge="🔥 Live"
          animes={trendData?.Page?.media}
          loading={trendLoading}
          action="View All"
          onAction={() => navigate('trending')}
        />
      </div>

      <GenreCloud />

      <AnimeGrid
        title="Top Rated"
        subtitle="Highest scored anime of all time"
        badge="⭐ Hall of Fame"
        animes={topData?.Page?.media}
        loading={topLoading}
        showRank
        action="View All"
        onAction={() => navigate('toprated')}
      />

      <AnimeGrid
        title="Most Popular"
        subtitle="All-time fan favourites"
        badge="👑 Legendary"
        animes={popData?.Page?.media}
        loading={popLoading}
        action="View All"
        onAction={() => navigate('popular')}
      />
    </main>
  )
}
