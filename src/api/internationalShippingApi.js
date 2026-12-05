import axiosInstance from './axiosInstance'

export async function getShippingShops(signal) {
  const shops = new Map()
  for (let page = 1; ; page += 1) {
    const { data: result } = await axiosInstance.get('/items', {
      params: { isShippable: true, page },
      signal,
    })

    for (const item of result.data) {
      if (item.isShippable !== true || item.grandMotherId == null) continue
      const id = String(item.grandMotherId)
      if (!shops.has(id)) {
        shops.set(id, { id, name: item.grandMotherName || 'متجر الجدّة', items: [] })
      }

      shops.get(id).items.push({
        id: item.id,
        itemId: item.id,
        name: item.name,
        description: item.description,
        price: item.price,
        image: item.image ? new URL(item.image, axiosInstance.defaults.baseURL + '/').href : null,
      })
    }

    if (!result.data.length || result.page * result.limit >= result.total) {
      return [...shops.values()]
    }
  }
}

export const shippingPhonePrefixes = { DE: '+49', FR: '+33', SE: '+46' }

export function formatShippingPhone(value, countryCode) {
  const prefix = shippingPhonePrefixes[countryCode]
  if (!prefix) return ''

  const number = String(value ?? '').replace(/[ ()-]/g, '')
  if (!/^\+?\d+$/.test(number)) return ''

  const international = number.startsWith('00') ? '+' + number.slice(2)
    : number.startsWith('+') ? number
      : prefix + number.replace(/^0/, '')

  return international.startsWith(prefix) && /^\+[1-9]\d{6,14}$/.test(international)
    ? international
    : ''
}
