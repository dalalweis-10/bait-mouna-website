export function subscriptionTitle(record) {
  if (record.planType === 'WEEKLY') return 'الاشتراك الأسبوعي'
  if (record.planType === 'MONTHLY') return 'الاشتراك الشهري'
  return 'اشتراك رقم ' + record.id
}

const statuses = new Map([
  ['PENDING', 'بانتظار التأكيد'],
  ['ACTIVE', 'نشط'],
  ['CANCELLED', 'ملغى'],
  ['COMPLETED', 'مكتمل'],
  ['EXPIRED', 'منتهٍ'],
])

export const subscriptionStatus = (status) => statuses.get(status) ?? status
