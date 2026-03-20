import { AppProvider, useApp } from './context/AppContext'
import Navbar      from './components/layout/Navbar'
import Footer      from './components/layout/Footer'
import AnimeDetail from './components/ui/AnimeDetail'
import HomePage    from './pages/HomePage'
import TrendingPage from './pages/TrendingPage'
import PopularPage  from './pages/PopularPage'
import TopRatedPage from './pages/TopRatedPage'
import SeasonalPage from './pages/SeasonalPage'
import SearchPage   from './pages/SearchPage'

function Router() {
  const { page } = useApp()

  const pages = {
    home:     <HomePage />,
    trending: <TrendingPage />,
    popular:  <PopularPage />,
    toprated: <TopRatedPage />,
    seasonal: <SeasonalPage />,
    search:   <SearchPage />,
  }

  return pages[page] || <HomePage />
}

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen" style={{ background: '#060310' }}>
        <Navbar />
        <Router />
        <Footer />
        <AnimeDetail />
      </div>
    </AppProvider>
  )
}
