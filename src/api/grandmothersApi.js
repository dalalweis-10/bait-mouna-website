import axiosInstance from './axiosInstance'

export const getGrandmotherDetailsUrl = (id) =>
  `${grandmothersListUrl}/${encodeURIComponent(id)}`

export const isGrandmotherApiReady = typeof getGrandmotherDetailsUrl === 'function'

function mapGrandmotherDetails(data) {
  const { profile } = data

  return {
    id: data.id,
    name: data.fullName,
    origin: profile?.caption ?? '',
    bio: profile?.bio ?? '',
    image: resolveGrandmotherImage(profile?.avatarUrl),
    rating: null,
    reviewsCount: null,
    story: {
      text: profile?.bio ?? '',
      audioSrc: '',
      audioTitle: '',
    },
    items: (data.items ?? []).map(item => ({
      ...item,
      image: resolveGrandmotherImage(item.image),
      description: item.story ?? '',
    })),
  }
}

function resolveGrandmotherImage(path) {
  if (!path) return null

  try {
    return new URL(path, grandmothersListUrl).href
  } catch {
    return null
  }
}

export async function getGrandmotherDetails(id, { signal } = {}) {
  const { data } = await axiosInstance.get(getGrandmotherDetailsUrl(id), { signal })
  return mapGrandmotherDetails(data)
}

const grandmothersApiBase = (
  import.meta.env.VITE_API_BASE_URL?.trim() ||
  'https://mouneh-backend-production.up.railway.app'
).replace(/\/+$/, '')

const grandmothersListUrl = grandmothersApiBase.endsWith('/api')
  ? `${grandmothersApiBase}/grandmas`
  : `${grandmothersApiBase}/api/grandmas`

function mapGrandmother({ id, fullName, profile, _count, rating }) {
  return {
    id,
    name: fullName,
    bio: profile?.bio ?? '',
    image: profile?.avatarUrl
      ? new URL(profile.avatarUrl, grandmothersListUrl).href
      : null,
    rating: rating ?? profile?.rating ?? null,
    itemCount: _count?.items ?? 0,
  }
}

export async function getGrandmothers({ signal } = {}) {
  const grandmothers = []
  let page = 1

  while (true) {
    const { data: result } = await axiosInstance.get(grandmothersListUrl, {
      params: { page },
      signal,
    })

    grandmothers.push(...result.data.map(mapGrandmother))

    if (!result.data.length || page * result.limit >= result.total) {
      return grandmothers
    }

    page += 1
  }
}
