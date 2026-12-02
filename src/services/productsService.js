import axiosInstance from './api/axiosInstance'

// TODO (API): استبدل null بدالة ترجع مسار قائمة البوكسات الحقيقي. لم أخترع مساراً.
// طالما هي null تعرض الصفحة بيانات التصميم المؤقتة.
export const getProductsUrl = null

export const isProductsApiReady = typeof getProductsUrl === 'function'

// TODO (API): حوّل منتج السيرفر لشكل الواجهة:
// { id, name, description, price, currency, image, available, itemsCount, grandmotherName, categories }
const mapProduct = (product) => product

export async function getProducts(params) {
  const { data } = await axiosInstance.get(getProductsUrl(), { params })
  // TODO (API): إذا كانت القائمة داخل حقل (مثل data.items) عدّل هنا
  return (Array.isArray(data) ? data : []).map(mapProduct)
}