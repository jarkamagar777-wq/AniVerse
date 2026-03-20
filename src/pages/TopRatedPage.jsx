import { useAniList } from '../hooks/useAniList'
import { QUERIES }    from '../utils/anilist'
import AnimeGrid      from '../components/sections/AnimeGrid'
import PageHeader     from '../components/ui/PageHeader'

export default function TopRatedPage() {
  const { data, loading } = useAniList(QUERIES.topRated, { page: 1, perPage: 24 }, [])
  return (
    <main className="pt-24 min-h-screen" style={{ background: '#060310' }}>
      <PageHeader
        title="Top Rated"
        subtitle="Highest scored anime of all time — the hall of fame"
        icon="⭐"
        color="#0FD3F2"
      />
      <AnimeGrid
        animes={data?.Page?.media}
        loading={loading}
        showRank
        columns="default"
      />
    </main>
  )
}
