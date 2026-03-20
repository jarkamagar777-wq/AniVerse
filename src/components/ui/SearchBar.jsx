import { useState, useRef, useEffect } from 'react'
import { useApp } from '../../context/AppContext'
import { fetchAniList, QUERIES } from '../../utils/anilist'

export default function SearchBar({ compact = false, large = false }) {
  const { doSearch } = useApp()
  const [query, setQuery]           = useState('')
  const [focused, setFocused]       = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading]       = useState(false)
  const inputRef = useRef(null)
  const debounceRef = useRef(null)

  // Live suggestions
  useEffect(() => {
    if (query.trim().length < 2) { setSuggestions([]); return }
    clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(async () => {
      setLoading(true)
      try {
        const data = await fetchAniList(QUERIES.search, { search: query, page: 1, perPage: 5 })
        setSuggestions(data?.Page?.media || [])
      } catch { setSuggestions([]) }
      setLoading(false)
    }, 350)
    return () => clearTimeout(debounceRef.current)
  }, [query])

  const submit = (e) => {
    e?.preventDefault()
    if (query.trim()) { doSearch(query.trim()); setSuggestions([]); setFocused(false); inputRef.current?.blur() }
  }

  const pickSuggestion = (anime) => {
    doSearch(anime.title?.english || anime.title?.romaji || '')
    setSuggestions([])
    setFocused(false)
  }

  const hasSuggestions = focused && suggestions.length > 0

  if (large) return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={submit}>
        <div
          className="relative rounded-2xl transition-all duration-500 search-glow"
          style={{
            background: 'rgba(13,10,42,0.7)',
            border: focused
              ? '1px solid rgba(15,211,242,0.6)'
              : '1px solid rgba(146,28,192,0.3)',
            backdropFilter: 'blur(20px)',
          }}
        >
          {/* Animated top border */}
          <div
            className="absolute top-0 left-4 right-4 h-px rounded"
            style={{
              background: focused
                ? 'linear-gradient(90deg, transparent, #921CC0, #007CE8, #0FD3F2, transparent)'
                : 'transparent',
              transition: 'background 0.5s',
            }}
          />

          <div className="flex items-center gap-3 px-5 py-4">
            {/* Search icon */}
            <div className="flex-shrink-0">
              <svg
                width="22" height="22" viewBox="0 0 24 24" fill="none"
                stroke={focused ? '#0FD3F2' : '#4C128A'}
                strokeWidth="2.5" strokeLinecap="round"
                style={{ transition: 'stroke 0.3s' }}
              >
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
            </div>

            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 200)}
              placeholder="Search anime, genres, studios..."
              className="flex-1 bg-transparent outline-none text-white placeholder-opacity-40 text-lg font-medium"
              style={{ fontFamily: 'Outfit, sans-serif', color: '#e2e8f0', caretColor: '#0FD3F2' }}
            />

            {/* Spinner / clear */}
            {loading && (
              <div className="w-5 h-5 rounded-full border-2 border-transparent animate-spin-slow" style={{ borderTopColor: '#0FD3F2' }} />
            )}
            {query && !loading && (
              <button type="button" onClick={() => { setQuery(''); setSuggestions([]) }}
                className="text-gray-500 hover:text-white transition-colors text-xl leading-none"
              >✕</button>
            )}

            {/* Search btn */}
            <button
              type="submit"
              className="flex-shrink-0 px-6 py-2.5 rounded-xl font-bold text-sm text-white transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, #921CC0, #082495)',
                boxShadow: '0 0 20px rgba(146,28,192,0.4)',
                fontFamily: 'Outfit, sans-serif',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 0 30px rgba(15,211,242,0.5)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 0 20px rgba(146,28,192,0.4)'}
            >
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Suggestions dropdown */}
      {hasSuggestions && (
        <div
          className="absolute top-full left-0 right-0 mt-2 rounded-2xl overflow-hidden z-50 animate-slide-down"
          style={{ background: 'rgba(8,4,28,0.97)', border: '1px solid rgba(146,28,192,0.3)', backdropFilter: 'blur(20px)', boxShadow: '0 20px 60px rgba(8,36,149,0.4)' }}
        >
          {suggestions.map((anime, i) => (
            <SuggestionItem key={anime.id} anime={anime} onClick={pickSuggestion} delay={i * 50} />
          ))}
        </div>
      )}
    </div>
  )

  // Compact version for navbar
  return (
    <div className="relative">
      <form onSubmit={submit}>
        <div
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 search-glow"
          style={{
            background: 'rgba(13,10,42,0.6)',
            border: focused ? '1px solid rgba(15,211,242,0.5)' : '1px solid rgba(146,28,192,0.25)',
            backdropFilter: 'blur(16px)',
          }}
        >
          <svg
            width="15" height="15" viewBox="0 0 24 24" fill="none"
            stroke={focused ? '#0FD3F2' : '#4C128A'}
            strokeWidth="2.5" strokeLinecap="round"
            style={{ flexShrink: 0, transition: 'stroke 0.3s' }}
          >
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 200)}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="Search anime..."
            className="bg-transparent outline-none text-sm font-medium w-full"
            style={{ fontFamily: 'Outfit, sans-serif', color: '#e2e8f0', caretColor: '#0FD3F2' }}
          />
          {loading && <div className="w-4 h-4 rounded-full border border-transparent animate-spin-slow flex-shrink-0" style={{ borderTopColor: '#0FD3F2' }} />}
        </div>
      </form>

      {/* Compact suggestions */}
      {hasSuggestions && (
        <div
          className="absolute top-full left-0 right-0 mt-2 rounded-xl overflow-hidden z-50 animate-slide-down"
          style={{ background: 'rgba(8,4,28,0.98)', border: '1px solid rgba(146,28,192,0.3)', backdropFilter: 'blur(20px)', boxShadow: '0 16px 48px rgba(8,36,149,0.5)', minWidth: '280px' }}
        >
          {suggestions.map((anime, i) => (
            <SuggestionItem key={anime.id} anime={anime} onClick={pickSuggestion} delay={i * 40} compact />
          ))}
        </div>
      )}
    </div>
  )
}

function SuggestionItem({ anime, onClick, delay = 0, compact = false }) {
  const title = anime.title?.english || anime.title?.romaji || ''
  return (
    <button
      onClick={() => onClick(anime)}
      className="w-full flex items-center gap-3 text-left transition-all duration-200 animate-fade-in"
      style={{
        padding: compact ? '10px 14px' : '12px 16px',
        animationDelay: `${delay}ms`,
        borderBottom: '1px solid rgba(146,28,192,0.1)',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'rgba(146,28,192,0.12)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      <img
        src={anime.coverImage?.extraLarge}
        alt={title}
        className="rounded-lg object-cover flex-shrink-0"
        style={{ width: compact ? 36 : 44, height: compact ? 48 : 58 }}
      />
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-white truncate" style={{ fontFamily: 'Outfit, sans-serif' }}>{title}</p>
        <div className="flex items-center gap-2 mt-0.5">
          {anime.genres?.[0] && (
            <span className="text-xs" style={{ color: '#007CE8' }}>{anime.genres[0]}</span>
          )}
          {anime.averageScore && (
            <span className="text-xs" style={{ color: '#0FD3F2' }}>★ {(anime.averageScore / 10).toFixed(1)}</span>
          )}
        </div>
      </div>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4C128A" strokeWidth="2">
        <path d="M5 12h14M12 5l7 7-7 7"/>
      </svg>
    </button>
  )
}
