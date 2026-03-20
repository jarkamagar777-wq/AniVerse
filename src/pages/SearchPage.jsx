import { useEffect, useState } from 'react'
import { useApp }    from '../context/AppContext'
import { fetchAniList, QUERIES } from '../utils/anilist'
import AnimeGrid     from '../components/sections/AnimeGrid'
import SearchBar     from '../components/ui/SearchBar'

export default function SearchPage() {
  const { searchQuery } = useApp()
  const [results,  setResults]  = useState([])
  const [loading,  setLoading]  = useState(false)

  useEffect(() => {
    if (!searchQuery) return
    setLoading(true)
    fetchAniList(QUERIES.search, { search: searchQuery, page: 1, perPage: 24 })
      .then(d  => { setResults(d?.Page?.media || []); setLoading(false) })
      .catch(() => setLoading(false))
  }, [searchQuery])

  return (
    <main className="pt-24 min-h-screen" style={{ background: '#060310' }}>
      {/* Search hero */}
      <div className="max-w-[1440px] mx-auto px-6 py-10">
        <div className="text-center mb-8">
          <h1
            className="font-display font-black mb-3"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              letterSpacing: '0.05em',
              background: 'linear-gradient(135deg, #921CC0, #007CE8, #0FD3F2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Search Results
          </h1>
          {searchQuery && (
            <p className="text-base" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Outfit, sans-serif' }}>
              Showing results for{' '}
              <span className="font-bold" style={{ color: '#0FD3F2' }}>"{searchQuery}"</span>
              {!loading && results.length > 0 && (
                <span style={{ color: 'rgba(255,255,255,0.3)' }}> — {results.length} found</span>
              )}
            </p>
          )}
        </div>
        <SearchBar large />
      </div>

      {/* Empty state */}
      {!loading && results.length === 0 && searchQuery && (
        <div className="text-center py-20">
          <div className="text-7xl mb-4">🔍</div>
          <h3
            className="font-display font-black text-3xl mb-2"
            style={{
              color: 'rgba(255,255,255,0.2)',
              letterSpacing: '0.05em',
            }}
          >
            No Results Found
          </h3>
          <p style={{ color: 'rgba(255,255,255,0.25)', fontFamily: 'Outfit, sans-serif' }}>
            Try a different search term or browse by genre
          </p>
        </div>
      )}

      {(loading || results.length > 0) && (
        <AnimeGrid
          title={searchQuery ? `"${searchQuery}"` : 'Results'}
          animes={results}
          loading={loading}
          columns="default"
        />
      )}
    </main>
  )
}
