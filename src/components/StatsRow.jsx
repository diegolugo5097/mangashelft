import { useApp } from '../context/AppContext'

function StatCard({ value, label, color = 'text-paper' }) {
  return (
    <div className="bg-surface border border-white/10 p-4">
      <div className={`font-mono text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-xs uppercase tracking-widest text-muted mt-1">{label}</div>
    </div>
  )
}

export default function StatsRow() {
  const { stats } = useApp()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      <StatCard value={stats.totalSeries}  label="Series" />
      <StatCard value={stats.totalOwned}   label="Tomos"    color="text-accent" />
      <StatCard
        value={stats.totalMissing}
        label="Faltantes"
        color={stats.totalMissing > 0 ? 'text-manga-red' : 'text-manga-green'}
      />
      <StatCard value={stats.completed}    label="Completas" color="text-manga-green" />
    </div>
  )
}
