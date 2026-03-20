import { createContext, useContext, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [page, setPage]           = useState('home')
  const [selectedId, setSelectedId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const openAnime = (id) => setSelectedId(id)
  const closeAnime = () => setSelectedId(null)
  const doSearch = (q) => { setSearchQuery(q); setPage('search') }

  return (
    <AppContext.Provider value={{ page, navigate, selectedId, openAnime, closeAnime, searchQuery, doSearch }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
