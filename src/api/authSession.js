import axiosInstance from './axiosInstance'
import { loginUser, logoutUser, refreshUser } from './authApi'

const sessionKey = 'mouneh.website.session'
const listeners = new Set()

function isCustomerSession(value) {
  return typeof value?.accessToken === 'string' && Boolean(value.accessToken)
    && typeof value.refreshToken === 'string' && Boolean(value.refreshToken)
    && Number.isInteger(value.user?.id)
    && value.user.role === 'CUSTOMER' && value.user.isActive === true
}

function readSession() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(sessionKey))
    return isCustomerSession(saved) ? saved : null
  } catch {
    return null
  }
}

let session = readSession()
let generation = 0
let pendingRefresh

export const getSession = () => session

export function subscribeSession(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function setSession(next) {
  session = next
  try {
    if (next) sessionStorage.setItem(sessionKey, JSON.stringify(next))
    else sessionStorage.removeItem(sessionKey)
  } catch {
    // The session remains available in memory.
  }
  listeners.forEach((listener) => listener())
}

export async function loginCustomer({ email, password }) {
  const data = await loginUser({ email, password })
  if (!isCustomerSession(data)) throw new Error('تعذّر بدء جلسة لحساب الزبون.')
  generation += 1
  setSession(data)
  return data.user
}

export async function logoutCustomer() {
  const currentGeneration = generation
  try {
    if (session) await logoutUser()
  } finally {
    if (generation === currentGeneration) {
      generation += 1
      setSession(null)
    }
  }
}

function refresh(previous) {
  if (pendingRefresh?.session === previous) return pendingRefresh.promise

  const promise = refreshUser(previous.refreshToken)
    .then((data) => {
      if (session !== previous || !isCustomerSession(data) || data.user.id !== previous.user.id) {
        throw new Error('تعذّر تجديد الجلسة. سجّل الدخول من جديد.')
      }
      setSession(data)
    })
    .catch((error) => {
      if (session === previous && (!error.isAxiosError || [400, 401, 403].includes(error.response?.status))) {
        generation += 1
        setSession(null)
      }
      throw error
    })
    .finally(() => {
      if (pendingRefresh?.session === previous) pendingRefresh = undefined
    })

  pendingRefresh = { session: previous, promise }
  return promise
}

axiosInstance.interceptors.request.use((config) => {
  if (!config.requiresSession) return config
  if (!session || (config.sessionRetried && config.sessionGeneration !== generation)) {
    throw new Error('سجّل الدخول من جديد.')
  }
  if (!config.url?.startsWith('/') || config.url.startsWith('//') || config.baseURL !== axiosInstance.defaults.baseURL) {
    throw new Error('مسار الطلب الخاص غير صالح.')
  }
  config.sessionGeneration = generation
  config.headers.set('Authorization', 'Bearer ' + session.accessToken)
  return config
})

axiosInstance.interceptors.response.use((response) => {
  if (response.config.requiresSession && response.config.sessionGeneration !== generation) {
    throw new Error('تغيّرت الجلسة.')
  }
  return response
}, async (error) => {
  const config = error.config
  if (!config?.requiresSession || error.response?.status !== 401
    || !session || config.sessionGeneration !== generation) throw error

  const usedCurrentToken = config.headers.get('Authorization') === 'Bearer ' + session.accessToken
  if (config.sessionRetried) {
    if (usedCurrentToken) {
      generation += 1
      setSession(null)
    }
    throw error
  }

  if (usedCurrentToken) await refresh(session)
  return axiosInstance.request({ ...config, sessionRetried: true })
})
