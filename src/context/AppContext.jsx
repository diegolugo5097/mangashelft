import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { loadUserData, saveUserData } from '../utils/storage'
import { calcMissing } from '../utils/volumes'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [user, setUser]   = useState(null)
  const [data, setData]   = useState({ series: [] })

  // Cargar datos al hacer login
  useEffect(() => {
    if (user) setData(loadUserData(user))
  }, [user])

  // Persistir automáticamente en localStorage
  const persist = useCallback((newData) => {
    setData(newData)
    if (user) saveUserData(user, newData)
  }, [user])

  // ── CRUD series ────────────────────────────────────────────────
  const saveSeries = (series) => {
    const exists = data.series.find(x => x.id === series.id)
    const updated = exists
      ? data.series.map(x => x.id === series.id ? series : x)
      : [...data.series, series]
    persist({ ...data, series: updated })
    return !exists // true = nueva serie
  }

  const deleteSeries = (id) => {
    persist({ ...data, series: data.series.filter(x => x.id !== id) })
  }

  // ── Tomos ──────────────────────────────────────────────────────
  const addVolume = (seriesId, vol) => {
    const updated = data.series.map(s => {
      if (s.id !== seriesId) return s
      const owned   = [...s.ownedVolumes, vol].sort((a, b) => a - b)
      const missing = calcMissing(owned, s.totalVolumes)
      return { ...s, ownedVolumes: owned, missingVolumes: missing, updatedAt: Date.now() }
    })
    persist({ ...data, series: updated })
  }

  const toggleVolume = (seriesId, vol) => {
    const updated = data.series.map(s => {
      if (s.id !== seriesId) return s
      let owned
      if (s.ownedVolumes.includes(vol)) {
        owned = s.ownedVolumes.filter(n => n !== vol)
      } else {
        owned = [...s.ownedVolumes, vol].sort((a, b) => a - b)
      }
      const missing = calcMissing(owned, s.totalVolumes)
      return { ...s, ownedVolumes: owned, missingVolumes: missing, updatedAt: Date.now() }
    })
    persist({ ...data, series: updated })
  }

  // ── Estadísticas ───────────────────────────────────────────────
  const stats = {
    totalSeries:   data.series.length,
    totalOwned:    data.series.reduce((a, s) => a + s.ownedVolumes.length, 0),
    totalMissing:  data.series.reduce((a, s) => a + s.missingVolumes.length, 0),
    completed:     data.series.filter(s => s.totalVolumes && s.ownedVolumes.length === s.totalVolumes).length,
  }

  return (
    <AppContext.Provider value={{
      user, setUser,
      data, stats,
      saveSeries, deleteSeries,
      addVolume, toggleVolume,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
