import axiosInstance from './axiosInstance'

export const getProductsUrl = () => '/boxes'

export const isProductsApiReady = true

function mapProduct(box) {
  const imagePath = box.image ?? box.imageUrl

  return {
    id: box.id,
    name: box.name,
    description: box.description ?? '',
    price: box.totalPrice ?? box.price,
    currency: box.currency ?? 'SYP',
    image: imagePath
      ? new URL(imagePath, axiosInstance.defaults.baseURL + '/').href
      : null,
    available: box.isAvailable ?? true,
    itemsCount: box._count?.items ?? box.itemsCount ?? box.items?.length,
    grandmotherName: box.grandMotherName ?? '',
    categories: box.season ? [box.season.toLowerCase()] : [],
  }
}

export async function getProducts(params, { signal } = {}) {
  const products = []
  let page = 1

  while (true) {
    const { data: result } = await axiosInstance.get(getProductsUrl(), {
      params: { ...params, page },
      signal,
    })

    products.push(...result.data.map(mapProduct))

    if (!result.data.length || result.page * result.limit >= result.total) {
      return products
    }

    page += 1
  }
}
export const getProductDetailsUrl = (id) => `/boxes/${encodeURIComponent(id)}`

export const isProductDetailsApiReady = typeof getProductDetailsUrl === 'function'

function mapProductDetails(box) {
  const boxItems = (box.boxItems ?? []).map(({ itemId, item, quantity }) => ({
    id: itemId,
    name: item?.name ?? '',
    image: item?.image ?? null,
    quantity,
    grandmotherName: item?.grandMotherName ?? '',
    grandmotherId: item?.grandMotherId ?? null,
  }))

  const grandmotherNames = [
    ...new Set(boxItems.map(item => item.grandmotherName).filter(Boolean)),
  ]

  return {
    ...mapProduct(box),
    grandmotherName: box.grandMotherName ?? grandmotherNames.join('، '),
    grandmotherId: box.grandMotherId ?? (
      boxItems[0]?.grandmotherId != null &&
      boxItems.every(item => item.grandmotherId === boxItems[0].grandmotherId)
        ? boxItems[0].grandmotherId
        : null
    ),
    boxItems,
    voiceMessage: box.voiceMessage?.audioUrl ? {
      title: box.voiceMessage.title,
      audioUrl: getPlayableVoiceUrl(box.voiceMessage.audioUrl),
    } : null,
  }
}

export async function getProductDetails(id, { signal } = {}) {
  const { data } = await axiosInstance.get(getProductDetailsUrl(id), { signal })
  return mapProductDetails(data)
}

const itemApiBase = (
  import.meta.env.VITE_API_BASE_URL?.trim() ||
  'https://mouneh-backend-production.up.railway.app'
).replace(/\/+$/, '')

const itemsUrl = itemApiBase.endsWith('/api')
  ? `${itemApiBase}/items`
  : `${itemApiBase}/api/items`

export async function getItemDetails(id, { signal } = {}) {
  const { data } = await axiosInstance.get(
    `${itemsUrl}/${encodeURIComponent(id)}`,
    { signal },
  )

  return {
    ...data,
    image: data.image ? new URL(data.image, itemsUrl).href : null,
    stockQuantity: data.stockQuantity == null ? null : Number(data.stockQuantity),
  }
}

function getPlayableVoiceUrl(url) {
  const cloudinaryMp4 = /^https:\/\/res\.cloudinary\.com\/([^/]+)\/video\/upload\/(v\d+\/[^?#]+)\.mp4([?#].*)?$/i
  return url.replace(cloudinaryMp4, 'https://res.cloudinary.com/$1/video/upload/f_mp3/$2.mp3$3')
}
