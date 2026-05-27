import { useEffect } from 'react'

const borderColor = {
  success: 'border-manga-green/50',
  error:   'border-manga-red/50',
  info:    'border-manga-amber/50',
}

export default function Toast({ msg, type = 'success', onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3000)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <div className={`
      fixed bottom-6 right-6 z-50
      bg-surface border ${borderColor[type]}
      px-4 py-3 text-sm leading-relaxed
      max-w-xs animate-fadeInUp
    `}>
      {msg}
    </div>
  )
}
