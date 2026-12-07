import { useSyncExternalStore } from 'react'

const storageKey = 'mouneh.website.cart'
const listeners = new Set()

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

let items = readCart()
let lastAddition = null
let dismissTimer

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return items
}

function saveCart(nextItems) {
  items = nextItems

  try {
    localStorage.setItem(storageKey, JSON.stringify(nextItems))
  } catch {
    // The cart remains usable in memory.
  }

  listeners.forEach(listener => listener())
}

export function addCartItem(item) {
  const entry = { ...item, quantity: item.quantity ?? 1, unit: 'صندوق' }
  const exists = items.some(current => current.id === entry.id)

  window.clearTimeout(dismissTimer)
  lastAddition = { name: entry.name }
  dismissTimer = window.setTimeout(dismissCartAddition, 1000)

  saveCart(exists
    ? items.map(current => current.id === entry.id ? entry : current)
    : [...items, entry])

  return items
}

export function removeCartItem(id) {
  saveCart(items.filter(item => item.id !== id))
}

export default function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot)
}

export function dismissCartAddition(delay = 0) {
  if (!lastAddition || lastAddition.closing) return
  window.clearTimeout(dismissTimer)
  if (delay > 0) {
    dismissTimer = window.setTimeout(dismissCartAddition, delay)
    return
  }
  lastAddition = { ...lastAddition, closing: true }
  listeners.forEach(listener => listener())

  dismissTimer = window.setTimeout(() => {
    lastAddition = null
    listeners.forEach(listener => listener())
  }, 250)
}

function getAdditionSnapshot() {
  return lastAddition
}

export function useCartAddition() {
  return useSyncExternalStore(subscribe, getAdditionSnapshot)
}
