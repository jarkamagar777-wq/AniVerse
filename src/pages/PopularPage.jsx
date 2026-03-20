import { useAniList } from '../hooks/useAniList'
import { QUERIES }    from '../utils/anilist'
import AnimeGrid      from '../components/sections/AnimeGrid'
import PageHeader     from '../components/ui/PageHeader'

export default function PopularPage() {
  const { data, loading } = useAniList(QUERIES.popular, { page: 1, perPage: 24 }, [])
  return (
    <main className="pt-24 min-h-screen" style={{ background: '#060310' }}>
      <PageHeader
        title="Most Popular"
        subtitle="All-time fan favourites — ranked by community popularity"
        icon="👑"
        color="#007CE8"
      />
      <AnimeGrid
        animes={data?.Page?.media}
        loading={loading}
        columns="default"
      />
    </main>
  )
}
