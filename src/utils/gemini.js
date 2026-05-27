import { GEMINI_URL } from './constants'

const PROMPT = `Analyze this manga/comic cover image carefully. Extract ALL information visible.

Respond with ONLY a valid JSON object, no other text, no markdown:
{
  "nombre": "exact manga title as shown",
  "tomos": [1, 2, 3],
  "autor": "author name or null",
  "genero": "Shōnen or Shōjo or Seinen or Josei or null",
  "total_tomos": 42,
  "confianza": "alta or media or baja"
}

Rules:
- "nombre": the manga series title (not the author name)
- "tomos": array of ALL volume numbers visible in the image. If one volume, use [1]. If multiple volumes like 1-3, use [1,2,3]
- "autor": mangaka name if visible, otherwise use your knowledge of the series
- "genero": demographic genre based on the series
- "total_tomos": total volumes in the complete series if you know it, otherwise null
- "confianza": "alta" if you recognize it clearly, "media" if unsure, "baja" if very uncertain
- Use null for truly unknown fields, never guess randomly`

export async function analyzeWithGemini(base64, mimeType) {
  const res = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{
        parts: [
          { inline_data: { mime_type: mimeType, data: base64 } },
          { text: PROMPT },
        ],
      }],
      generationConfig: {
        temperature: 0,
        maxOutputTokens: 2048,
      },
    }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err?.error?.message || 'Error al llamar a Gemini')
  }

  const data = await res.json()
  const parts = data.candidates?.[0]?.content?.parts
  const raw   = parts ? parts.map(p => p.text || '').join('') : ''

  console.log('Gemini raw:', raw)

  const clean = raw.replace(/```json|```/gi, '').trim()
  const match = clean.match(/\{[\s\S]*\}/)

  if (!match) {
    return { nombre: null, tomos: [], autor: null, genero: null, total_tomos: null, confianza: 'baja' }
  }

  try {
    const result = JSON.parse(match[0])
    // Normalizar: si viene "tomo" (singular) convertir a array
    if (result.tomo && !result.tomos) {
      result.tomos = [result.tomo]
    }
    if (!Array.isArray(result.tomos)) {
      result.tomos = result.tomos ? [result.tomos] : []
    }
    return result
  } catch {
    return { nombre: null, tomos: [], autor: null, genero: null, total_tomos: null, confianza: 'baja' }
  }
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader   = new FileReader()
    reader.onload  = () => resolve({ base64: reader.result.split(',')[1], mimeType: file.type || 'image/jpeg' })
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
