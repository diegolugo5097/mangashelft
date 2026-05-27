import { useApp } from '../context/AppContext'

export default function Header() {
  const { user, setUser } = useApp()

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-white/10 flex items-center justify-between px-6 py-4">
      <div className="font-serif text-xl font-bold text-accent">本棚 MangaShelf</div>

      <div className="flex items-center gap-3">
        {/* Indicador Gemini activo */}
        <div className="flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 bg-manga-green/10 border border-manga-green/35 text-manga-green">
          <span className="w-1.5 h-1.5 rounded-full bg-manga-green animate-pulse-dot" />
          Gemini activo
        </div>

        <span className="text-xs text-muted">@{user}</span>

        <button
          onClick={() => setUser(null)}
          className="border border-white/10 text-muted px-3 py-1 text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-colors"
        >
          Salir
        </button>
      </div>
    </header>
  )
}
