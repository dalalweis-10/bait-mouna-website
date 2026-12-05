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

  saveCart(exists
    ? items.map(current => current.id === entry.id ? entry : current)
    : [...items, entry])
}

export function removeCartItem(id) {
  saveCart(items.filter(item => item.id !== id))
}

export default function useCart() {
  return useSyncExternalStore(subscribe, getSnapshot)
}