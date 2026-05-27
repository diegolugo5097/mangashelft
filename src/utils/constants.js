// ─── Gemini API ───────────────────────────────────────────────────
export const GEMINI_KEY = import.meta.env.VITE_GEMINI_KEY
export const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_KEY}`

// ─── LocalStorage keys ────────────────────────────────────────────
export const USERS_KEY = 'mangashelf_users'
export const dataKey   = (uid) => `mangashelf_data_${uid}`
