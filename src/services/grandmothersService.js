import axiosInstance from '../api/axiosInstance'

// TODO (API): لما يجهز الباك إند، استبدل null بدالة تستقبل id وترجع المسار الحقيقي.
// لا أعرف المسار، ولم أخترعه. طالما هي null تعرض الصفحة بيانات التصميم المؤقتة.
export const getGrandmotherDetailsUrl = null

export const isGrandmotherApiReady = typeof getGrandmotherDetailsUrl === 'function'

// TODO (API): حوّل شكل رد السيرفر لشكل MOCK_GRANDMOTHER الموجود بـ GrandmotherDetailsPage.jsx
const mapGrandmotherDetails = (data) => data

export async function getGrandmotherDetails(id) {
  const { data } = await axiosInstance.get(getGrandmotherDetailsUrl(id))
  return mapGrandmotherDetails(data)
}