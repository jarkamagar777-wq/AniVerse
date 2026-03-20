import { useAniList } from '../hooks/useAniList'
import { QUERIES }    from '../utils/anilist'
import AnimeGrid      from '../components/sections/AnimeGrid'
import PageHeader     from '../components/ui/PageHeader'

export default function TrendingPage() {
  const { data, loading } = useAniList(QUERIES.trending, { page: 1, perPage: 24 }, [])
  return (
    <main className="pt-24 min-h-screen" style={{ background: '#060310' }}>
      <PageHeader
        title="Trending Now"
        subtitle="Most watched anime this week — live data from AniList"
        icon="🔥"
        color="#921CC0"
      />
      <AnimeGrid
        animes={data?.Page?.media}
        loading={loading}
        columns="default"
      />
    </main>
  )
}
