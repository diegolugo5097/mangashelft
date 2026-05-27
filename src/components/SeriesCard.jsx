import { useState } from 'react'
import { useApp } from '../context/AppContext'
import VolumeChip from './VolumeChip'

export default function SeriesCard({ series, onEdit }) {
  const { deleteSeries, addVolume, toggleVolume } = useApp()
  const [open, setOpen] = useState(false)

  const { name, author, genre, totalVolumes, ownedVolumes, missingVolumes, status } = series
  const owned      = ownedVolumes.length
  const pct        = totalVolumes ? Math.round((owned / totalVolumes) * 100) : null
  const isComplete = totalVolumes && owned === totalVolumes
  const maxVol     = totalVolumes || (owned ? Math.max(...ownedVolumes) + 3 : 5)

  const handleDelete = () => {
    if (window.confirm(`¿Eliminar "${name}"?`)) deleteSeries(series.id)
  }

  return (
    <div className="bg-surface border border-white/10 overflow-hidden">
      {/* Header de la tarjeta */}
      <div
        className="flex items-center gap-4 px-5 py-4 cursor-pointer hover:bg-surface2 transition-colors"
        onClick={() => setOpen(v => !v)}
      >
        {/* Lomo de color */}
        <div className={`w-1.5 self-stretch flex-shrink-0 ${isComplete ? 'bg-manga-green' : 'bg-accent'}`} />

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="font-semibold truncate">{name}</div>
          <div className="text-xs text-muted font-mono mt-0.5">
            {author && <span>{author} · </span>}
            {owned} tomo{owned !== 1 ? 's' : ''} ·{' '}
            {totalVolumes ? `${pct}% completo` : 'total no definido'}
          </div>
          {pct !== null && (
            <div className="h-0.5 bg-surface2 mt-1.5">
              <div
                className={`h-full transition-all ${isComplete ? 'bg-manga-green' : 'bg-accent'}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          )}
        </div>

        {/* Badges */}
        <div className="flex gap-2 items-center flex-shrink-0 flex-wrap justify-end">
          {genre && (
            <span className="badge border-manga-amber/50 text-manga-amber bg-manga-amber/8">{genre}</span>
          )}
          {isComplete ? (
            <span className="badge border-manga-green/50 text-manga-green bg-manga-green/8">✓ Completo</span>
          ) : missingVolumes.length > 0 ? (
            <span className="badge border-manga-red/50 text-manga-red bg-manga-red/8">
              {missingVolumes.length} falt.
            </span>
          ) : null}
        </div>

        <span className={`text-muted text-xs transition-transform ${open ? 'rotate-90' : ''}`}>▶</span>
      </div>

      {/* Detalle expandible */}
      {open && (
        <div className="border-t border-white/10 px-5 py-5">
          {/* Mapa de tomos */}
          <div className="text-xs uppercase tracking-widest text-muted mb-3">
            Mapa de tomos — toca para marcar / desmarcar
          </div>
          <div className="flex flex-wrap gap-1 mb-4">
            {Array.from({ length: maxVol }, (_, i) => i + 1).map(n => (
              <VolumeChip
                key={n}
                number={n}
                owned={ownedVolumes.includes(n)}
                missing={missingVolumes.includes(n)}
                onToggle={() => toggleVolume(series.id, n)}
              />
            ))}
          </div>

          {/* Lista de faltantes */}
          {missingVolumes.length > 0 && (
            <div className="mb-4">
              <div className="text-xs uppercase tracking-widest text-muted mb-2">Tomos faltantes</div>
              {missingVolumes.map(n => (
                <div
                  key={n}
                  className="flex items-center justify-between px-3 py-2 bg-manga-red/6 border border-manga-red/20 mb-1"
                >
                  <span className="text-sm font-mono text-manga-red">
                    Tomo #{String(n).padStart(2, '0')}
                  </span>
                  <button
                    onClick={() => addVolume(series.id, n)}
                    className="text-xs px-2 py-1 border border-manga-green/40 text-manga-green hover:bg-manga-green/10 transition-colors uppercase tracking-wide"
                  >
                    + Obtenido
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Acciones */}
          <div className="flex gap-2 justify-end mt-2">
            <button
              onClick={() => onEdit(series)}
              className="text-xs px-3 py-1.5 border border-white/10 text-muted hover:border-paper hover:text-paper transition-colors uppercase tracking-wide"
            >
              Editar
            </button>
            <button onClick={handleDelete} className="btn-danger">Eliminar</button>
          </div>
        </div>
      )}
    </div>
  )
}
