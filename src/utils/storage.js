import { USERS_KEY, dataKey } from './constants'

export const loadUsers = () => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {} }
  catch { return {} }
}

export const saveUsers = (users) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users))

export const loadUserData = (uid) => {
  try { return JSON.parse(localStorage.getItem(dataKey(uid))) || { series: [] } }
  catch { return { series: [] } }
}

export const saveUserData = (uid, data) =>
  localStorage.setItem(dataKey(uid), JSON.stringify(data))
