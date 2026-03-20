import { useState, useEffect, useRef } from 'react'
import { fetchAniList } from '../utils/anilist'

export function useAniList(query, variables = {}, deps = []) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const varStr = JSON.stringify(variables)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)
    fetchAniList(query, variables)
      .then(d  => { if (!cancelled) { setData(d);    setLoading(false) } })
      .catch(e => { if (!cancelled) { setError(e);   setLoading(false) } })
    return () => { cancelled = true }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [varStr, ...deps])

  return { data, loading, error }
}
