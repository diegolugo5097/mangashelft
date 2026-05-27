import { useState } from 'react'
import { useApp } from '../context/AppContext'
import SeriesCard from './SeriesCard'
import SeriesModal from './SeriesModal'
import StatsRow from './StatsRow'
import Toast from './Toast'
import { useToast } from '../hooks/useToast'

export default function CollectionView() {
  const { data } = useApp()
  const { toast, showToast, clearToast } = useToast()

  const [showModal,  setShowModal]  = useState(false)
  const [editSeries, setEditSeries] = useState(null)
  const [search,     setSearch]     = useState('')
  const [filter,     setFilter]     = useState('all')
  const [sortBy,     setSortBy]     = useState('name')

  const openAdd  = ()  => { setEditSeries(null);   setShowModal(true) }
  const openEdit = (s) => { setEditSeries(s);       setShowModal(true) }
  const closeModal = () => { setShowModal(false);  setEditSeries(null) }

  // ── Filtrar y ordenar ──────────────────────────────────────────
  const filtered = [...data.series]
    .filter(s => {
      const q = search.toLowerCase()
      const matchSearch = !q
        || s.name.toLowerCase().includes(q)
        || (s.author || '').toLowerCase().includes(q)
        || (s.genre  || '').toLowerCase().includes(q)
      const matchFilter =
        filter === 'all'
        || s.status === filter
        || (filter === 'missing'        && s.missingVolumes.length > 0)
        || (filter === 'complete_owned' && s.totalVolumes && s.ownedVolumes.length === s.totalVolumes)
      return matchSearch && matchFilter
    })
    .sort((a, b) => {
      if (sortBy === 'name')    return a.name.localeCompare(b.name)
      if (sortBy === 'missing') return b.missingVolumes.length - a.missingVolumes.length
      if (sortBy === 'owned')   return b.ownedVolumes.length  - a.ownedVolumes.length
      if (sortBy === 'recent')  return b.updatedAt - a.updatedAt
      return 0
    })

  return (
    <main className="max-w-4xl mx-auto px-6 py-6">
      <StatsRow />

      {/* Título de sección */}
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs uppercase tracking-[3px] text-muted">Tu colección</span>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      {/* Barra de búsqueda y filtros */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <input
          className="flex-1 min-w-[180px] bg-surface border border-white/10 text-paper px-3 py-2.5 text-sm outline-none focus:border-accent transition-colors"
          placeholder="Buscar por nombre, autor, género..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select
          className="bg-surface border border-white/10 text-paper px-3 py-2.5 text-sm outline-none cursor-pointer"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          <option value="all">Todas</option>
          <option value="missing">Con faltantes</option>
          <option value="complete_owned">Completas</option>
          <option value="ongoing">En curso</option>
          <option value="hiatus">En pausa</option>
        </select>
        <select
          className="bg-surface border border-white/10 text-paper px-3 py-2.5 text-sm outline-none cursor-pointer"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
        >
          <option value="name">A–Z</option>
          <option value="recent">Recientes</option>
          <option value="missing">Más faltantes</option>
          <option value="owned">Más tomos</option>
        </select>
        <button className="btn-add px-6" onClick={openAdd}>+ Agregar</button>
      </div>

      {/* Lista de series */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 opacity-30">📚</div>
          <div className="text-muted text-sm">
            {data.series.length === 0
              ? 'Colección vacía. ¡Agrega tu primer manga!'
              : 'Sin resultados para esa búsqueda.'}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(s => (
            <SeriesCard key={s.id} series={s} onEdit={openEdit} />
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <SeriesModal
          series={editSeries}
          onClose={closeModal}
          showToast={showToast}
        />
      )}

      {/* Toast */}
      {toast && <Toast key={toast.id} msg={toast.msg} type={toast.type} onDone={clearToast} />}
    </main>
  )
}
