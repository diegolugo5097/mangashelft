import { useState, useRef } from 'react'
import { useApp } from '../context/AppContext'
import { analyzeWithGemini, fileToBase64 } from '../utils/gemini'
import { parseVolumes, calcMissing } from '../utils/volumes'

export default function SeriesModal({ series, onClose, showToast }) {
  const { saveSeries } = useApp()

  const [name,       setName]       = useState(series?.name        || '')
  const [author,     setAuthor]     = useState(series?.author      || '')
  const [genre,      setGenre]      = useState(series?.genre       || '')
  const [totalVols,  setTotalVols]  = useState(series?.totalVolumes?.toString() || '')
  const [ownedInput, setOwnedInput] = useState(series ? series.ownedVolumes.join(', ') : '')
  const [status,     setStatus]     = useState(series?.status      || 'ongoing')
  const [preview,    setPreview]    = useState(null)
  const [scanning,   setScanning]   = useState(false)
  const [aiResult,   setAiResult]   = useState(null)

  const fileRef = useRef()

  const handleImage = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
    setAiResult(null)
    setScanning(true)
    try {
      const { base64, mimeType } = await fileToBase64(file)
      const result = await analyzeWithGemini(base64, mimeType)
      setAiResult(result)
    } catch (err) {
      showToast('Error al analizar: ' + err.message, 'error')
    } finally {
      setScanning(false)
    }
  }

  const applyAi = () => {
    if (!aiResult) return
    if (aiResult.nombre)      setName(aiResult.nombre)
    if (aiResult.autor)       setAuthor(aiResult.autor)
    if (aiResult.genero)      setGenre(aiResult.genero)
    if (aiResult.total_tomos) setTotalVols(String(aiResult.total_tomos))

    // Manejar array de tomos detectados
    if (aiResult.tomos && aiResult.tomos.length > 0) {
      const cur      = ownedInput.trim()
      const curParts = cur ? cur.split(',').map(s => s.trim()) : []
      const newNums  = aiResult.tomos.map(String).filter(n => !curParts.includes(n))
      if (newNums.length > 0) {
        setOwnedInput(cur ? cur + ', ' + newNums.join(', ') : newNums.join(', '))
      }
    }
    setAiResult(null)
    showToast('Datos de IA aplicados ✓')
  }

  const handleSave = () => {
    if (!name.trim()) return
    const owned   = parseVolumes(ownedInput)
    const total   = totalVols ? parseInt(totalVols) : null
    const missing = calcMissing(owned, total)

    const isNew = saveSeries({
      id:             series?.id || Date.now().toString(),
      name:           name.trim(),
      author:         author.trim(),
      genre:          genre.trim(),
      totalVolumes:   total,
      ownedVolumes:   owned,
      missingVolumes: missing,
      status,
      createdAt:      series?.createdAt || Date.now(),
      updatedAt:      Date.now(),
    })

    showToast(isNew ? `"${name}" agregado ✓` : `"${name}" actualizado ✓`)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 bg-ink/88 z-50 flex items-center justify-center p-4"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-surface border border-white/10 p-8 w-[480px] max-w-full max-h-[88vh] overflow-y-auto">
        {/* Título */}
        <div className="flex items-center gap-3 mb-6">
          <h2 className="text-sm font-semibold uppercase tracking-widest">
            {series ? 'Editar manga' : 'Agregar manga'}
          </h2>
          <span className="ml-auto text-xs font-mono px-2 py-0.5 bg-manga-green/12 border border-manga-green/35 text-manga-green">
            ✨ Gemini listo
          </span>
        </div>

        {/* Escáner de portada */}
        <div
          className="border border-dashed border-accent/40 p-5 text-center cursor-pointer hover:border-accent transition-colors mb-4"
          onClick={() => fileRef.current.click()}
        >
          {preview
            ? <img src={preview} alt="portada" className="max-w-full max-h-40 object-contain mx-auto mb-2" />
            : (
              <>
                <div className="text-3xl mb-2">📷</div>
                <div className="text-xs text-muted uppercase tracking-widest">Toca para fotografiar la portada</div>
              </>
            )
          }
          <div className="text-xs text-manga-green font-mono mt-1">
            Gemini detectará nombre, tomos, autor y género automáticamente
          </div>
          {scanning && (
            <div className="flex items-center justify-center gap-2 mt-2 text-xs text-manga-amber font-mono">
              <span className="w-3 h-3 border-2 border-manga-amber/30 border-t-manga-amber rounded-full animate-spin-fast" />
              Gemini analizando...
            </div>
          )}
          <input type="file" ref={fileRef} accept="image/*" capture="environment" onChange={handleImage} className="hidden" />
        </div>

        {/* Resultado de Gemini */}
        {aiResult && (
          <div className="bg-manga-amber/7 border border-manga-amber/30 p-4 mb-4">
            <div className="text-xs uppercase tracking-widest text-manga-amber mb-3">
              ✨ Detectado por Gemini · confianza: {aiResult.confianza}
            </div>
            {[
              ['Nombre',      aiResult.nombre],
              ['Tomos',       aiResult.tomos?.length > 0 ? aiResult.tomos.join(', ') : null],
              ['Autor',       aiResult.autor],
              ['Género',      aiResult.genero],
              ['Total tomos', aiResult.total_tomos],
            ].filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="flex justify-between text-sm mb-1">
                <span className="text-muted">{k}</span>
                <span className="font-semibold font-mono text-right max-w-[60%]">{v}</span>
              </div>
            ))}
            <button
              onClick={applyAi}
              className="mt-3 text-xs px-3 py-1.5 bg-manga-amber/15 border border-manga-amber/40 text-manga-amber hover:bg-manga-amber/25 transition-colors uppercase tracking-wide"
            >
              ✓ Usar estos datos
            </button>
          </div>
        )}

        {/* Formulario */}
        <div className="mb-4">
          <label className="field-label">Nombre *</label>
          <input className="field-input" value={name} onChange={e => setName(e.target.value)} placeholder="ej: Berserk, One Piece..." />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="field-label">Autor</label>
            <input className="field-input" value={author} onChange={e => setAuthor(e.target.value)} placeholder="ej: Kentaro Miura" />
          </div>
          <div>
            <label className="field-label">Género</label>
            <input className="field-input" value={genre} onChange={e => setGenre(e.target.value)} placeholder="ej: Shōnen, Seinen..." />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <label className="field-label">Total de tomos</label>
            <input type="number" min="1" className="field-input" value={totalVols} onChange={e => setTotalVols(e.target.value)} placeholder="ej: 42" />
            <p className="text-xs text-muted mt-1">Vacío si no ha terminado.</p>
          </div>
          <div>
            <label className="field-label">Estado</label>
            <select className="field-input" value={status} onChange={e => setStatus(e.target.value)}>
              <option value="ongoing">En curso</option>
              <option value="complete">Completo</option>
              <option value="hiatus">En pausa</option>
            </select>
          </div>
        </div>

        <div className="mb-4">
          <label className="field-label">Tomos que tienes</label>
          <input className="field-input" value={ownedInput} onChange={e => setOwnedInput(e.target.value)} placeholder="ej: 1, 2, 3-8, 10, 12" />
          <p className="text-xs text-muted mt-1">Comas para separar. Rango: 1-5 equivale a 1, 2, 3, 4, 5.</p>
        </div>

        <div className="flex gap-3 justify-end mt-6">
          <button className="btn-secondary" onClick={onClose}>Cancelar</button>
          <button
            className="px-6 py-2.5 bg-accent text-white text-sm font-semibold uppercase tracking-widest hover:opacity-85 transition-opacity disabled:opacity-40"
            onClick={handleSave}
            disabled={!name.trim()}
          >
            Guardar
          </button>
        </div>
      </div>
    </div>
  )
}
