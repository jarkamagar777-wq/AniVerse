import { useApp } from '../../context/AppContext'

const GENRES = [
  { name: 'Action',        color: '#921CC0' },
  { name: 'Romance',       color: '#007CE8' },
  { name: 'Fantasy',       color: '#4C128A' },
  { name: 'Sci-Fi',        color: '#0FD3F2' },
  { name: 'Comedy',        color: '#082495' },
  { name: 'Drama',         color: '#921CC0' },
  { name: 'Horror',        color: '#171665' },
  { name: 'Mystery',       color: '#4C128A' },
  { name: 'Slice of Life', color: '#007CE8' },
  { name: 'Sports',        color: '#082495' },
  { name: 'Mecha',         color: '#0FD3F2' },
  { name: 'Psychological', color: '#921CC0' },
  { name: 'Supernatural',  color: '#007CE8' },
  { name: 'Isekai',        color: '#4C128A' },
  { name: 'Music',         color: '#0FD3F2' },
]

export default function GenreCloud() {
  const { doSearch } = useApp()
  return (
    <section className="py-12">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-7 rounded-full" style={{ background: 'linear-gradient(180deg, #921CC0, #0FD3F2)' }} />
          <h2 className="font-display font-black text-white text-xl tracking-wider">Browse by Genre</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {GENRES.map(({ name, color }) => (
            <button
              key={name}
              onClick={() => doSearch(name)}
              className="px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300"
              style={{
                background: `${color}12`,
                border: `1px solid ${color}30`,
                color,
                fontFamily: 'Outfit, sans-serif',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = `${color}25`
                e.currentTarget.style.transform = 'translateY(-3px)'
                e.currentTarget.style.boxShadow = `0 8px 24px ${color}30`
                e.currentTarget.style.borderColor = `${color}60`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = `${color}12`
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.borderColor = `${color}30`
              }}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
