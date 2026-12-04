import { useNavigate } from 'react-router-dom'
import useProducts from '../../../../hooks/useProducts'
import GrandmotherItemsSection from '../GrandmotherItemsSection/GrandmotherItemsSection'

export default function GrandmotherBoxes({ grandMotherId, grandMotherName }) {
  const navigate = useNavigate()
  const { data: boxes } = useProducts({ grandMotherId })

  // نستبعد فقط ما كان غير متوفر صراحةً (نفس منطق OtherBoxes)
  const items = (Array.isArray(boxes) ? boxes : []).filter(
    (box) => (box.available ?? box.isAvailable) !== false,
  )

  return (
    <GrandmotherItemsSection
      id="grandmother-boxes-title"
      title={grandMotherName ? `بوكسات ${grandMotherName}` : 'بوكسات الجدّة'}
      items={items}
      actionLabel="اكتشف البوكس"
      onAction={(box) => navigate(`/products/${box.id}`)}
    />
  )
}