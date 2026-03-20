import { useApp } from '../../context/AppContext'

const LINKS = {
  Discover: ['Trending', 'Popular', 'Top Rated', 'Seasonal', 'Hot Picks'],
  Genres:   ['Action', 'Romance', 'Fantasy', 'Sci-Fi', 'Horror'],
  About:    ['AniList API', 'Privacy Policy', 'Contact', 'Sitemap'],
}

export default function Footer() {
  const { navigate, doSearch } = useApp()

  return (
    <footer
      className="relative overflow-hidden pt-16 pb-8"
      style={{
        background: '#03020c',
        borderTop: '1px solid rgba(146,28,192,0.12)',
      }}
    >
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #921CC0, #082495, #007CE8, #0FD3F2, transparent)' }}
      />

      {/* Background decoration */}
      <div
        className="absolute bottom-0 left-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(146,28,192,0.04) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <div
        className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(0,124,232,0.04) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative max-w-[1440px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">

          {/* Brand column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-black text-white text-lg"
                style={{
                  background: 'linear-gradient(135deg, #921CC0, #4C128A, #082495)',
                  boxShadow: '0 0 20px rgba(146,28,192,0.4)',
                }}
              >
                A
              </div>
              <div>
                <div
                  className="font-display font-black text-xl tracking-[0.15em]"
                  style={{
                    background: 'linear-gradient(135deg, #921CC0, #007CE8, #0FD3F2)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  ANIVERSE
                </div>
                <div className="text-[9px] tracking-[0.25em] uppercase" style={{ color: '#007CE8' }}>
                  Discover · Explore
                </div>
              </div>
            </div>
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Outfit, sans-serif', maxWidth: 300 }}
            >
              Just a model of a premium anime streaming website, built for fun. All data is sourced from the Anilist GraphQl API.
            </p>

            {/* Social / badge row */}
            <div className="flex items-center gap-3">
              <div
                className="px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{
                  background: 'rgba(146,28,192,0.1)',
                  border: '1px solid rgba(146,28,192,0.25)',
                  color: '#0fd3f2',
                  fontFamily: 'Orbitron, sans-serif',
                }}
              >
                Powered by AniList
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <h4
                className="font-semibold text-xs uppercase tracking-widest mb-4"
                style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Orbitron, sans-serif' }}
              >
                {section}
              </h4>
              <ul className="space-y-3">
                {links.map(l => (
                  <li key={l}>
                    <button
                      onClick={() => {
                        if (section === 'Discover') {
                          const map = { Trending: 'trending', Popular: 'popular', 'Top Rated': 'toprated', Seasonal: 'seasonal', 'Hot Picks': 'home' }
                          navigate(map[l] || 'home')
                        } else if (section === 'Genres') {
                          doSearch(l)
                        }
                      }}
                      className="text-sm transition-colors duration-200"
                      style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Outfit, sans-serif', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
                      onMouseEnter={e => e.currentTarget.style.color = '#007CE8'}
                      onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
                    >
                      {l}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Outfit, sans-serif' }}
          >
            © {new Date().getFullYear()} Aniverse. Data sourced from AniList GraphQL API.
          </p>
          <p
            className="text-xs"
            style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Outfit, sans-serif' }}
          >
            Built with ♥ for anime fans worldwide by Kaji...
          </p>
        </div>
      </div>
    </footer>
  )
}
