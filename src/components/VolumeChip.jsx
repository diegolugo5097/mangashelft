export default function VolumeChip({ number, owned, missing, onToggle }) {
  const base   = 'w-9 h-9 flex items-center justify-center font-mono text-xs border cursor-pointer transition-all hover:scale-110 hover:border-accent hover:z-10'
  const state  = owned
    ? 'bg-accent border-accent text-white'
    : missing
      ? 'bg-manga-red/8 border-manga-red/30 text-manga-red'
      : 'border-white/10 text-muted'

  return (
    <div
      className={`${base} ${state}`}
      title={`Tomo ${number}`}
      onClick={onToggle}
    >
      {number}
    </div>
  )
}
