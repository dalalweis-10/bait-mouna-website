import axiosInstance from './axiosInstance'
import { getGrandmotherDetails } from './grandmothersApi'

function mediaUrl(value) {
  if (!value) return null
  try {
    const url = new URL(value, axiosInstance.defaults.baseURL + '/')
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

export const getGrandmotherOfMonth = async (year, month, signal) => {
  const response = await axiosInstance.get('/grandma-of-month', {
    params: { year, month, limit: 1 },
    signal,
  })
  const records = response.data?.data
  if (!Array.isArray(records)) throw new Error('Invalid grandma-of-month response.')
  if (!records.length) return null

  const record = records[0]
  if (!record.grandmaId) throw new Error('Missing grandmaId.')
  const grandmother = await getGrandmotherDetails(record.grandmaId, { signal })
  return {
    ...grandmother,
    bio: record.story || grandmother.bio,
    image: mediaUrl(record.avatarUrl) || grandmother.image,
    audioSrc: grandmother.story?.audioSrc,
  }
}

export const getPopularBoxes = async (signal) => {
  const response = await axiosInstance.get('/boxes/popular', {
    params: { limit: 3 },
    signal,
  })
  const records = response.data?.data
  if (!Array.isArray(records)) throw new Error('Invalid popular boxes response.')
  return records.slice(0, 3).map((box) => ({
    id: box.id,
    name: box.name,
    description: box.description,
    price: box.totalPrice,
    image: mediaUrl(box.imageUrl ?? box.image),
    grandmaName: box.grandMother?.fullName ?? box.grandma?.fullName
      ?? box.boxItems?.find(({ item }) => item?.grandMotherName)?.item.grandMotherName,
  }))
}
