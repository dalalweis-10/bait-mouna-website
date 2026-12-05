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
        image: item.image ? new URL(item.image, axiosInstance.defaults.baseURL + '/').href : null,
      })
    }

    if (!result.data.length || result.page * result.limit >= result.total) {
      return [...shops.values()]
    }
  }
}
