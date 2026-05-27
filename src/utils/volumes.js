/**
 * Parsea un string como "1, 2, 3-8, 10" → [1,2,3,4,5,6,7,8,10]
 */
export function parseVolumes(str) {
  const result = new Set()
  str.split(',').map(s => s.trim()).filter(Boolean).forEach(part => {
    const range = part.match(/^(\d+)\s*[-–]\s*(\d+)$/)
    if (range) {
      for (let i = +range[1]; i <= +range[2]; i++) result.add(i)
    } else if (/^\d+$/.test(part)) {
      result.add(+part)
    }
  })
  return [...result].sort((a, b) => a - b)
}

/**
 * Recalcula los tomos faltantes dado un array de poseídos y el total.
 */
export function calcMissing(owned, total) {
  if (!total) return []
  return Array.from({ length: total }, (_, i) => i + 1).filter(n => !owned.includes(n))
}
