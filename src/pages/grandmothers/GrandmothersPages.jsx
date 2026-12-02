import { useMemo, useState } from 'react'
import GrandmothersIntro from './components/GrandmothersIntro/GrandmothersIntro'
import GrandmothersToolbar from './components/GrandmothersToolbar/GrandmothersToolbar'
import GrandmothersGrid from './components/GrandmothersGrid/GrandmothersGrid'

// TODO (أنت): ضع مسارات صور الجدات الصحيحة
import alAbdImage from '../../assets/Gradient.png'
import khalilImage from '../../assets/khalilImage (2).png'
import sulaimaImage from '../../assets/sulaimaImage.png'
import naderImage from '../../assets/naderImage.png'
import talalImage from '../../assets/talalImage.png'
import fawazImage from '../../assets/fawazImage.png'

// TODO (API لاحقاً): هذه بيانات مؤقتة من التصميم، وتُستبدل بالبيانات الحقيقية عبر prop grandmothers
const DEFAULT_GRANDMOTHERS = [
  { id: 'umm-al-abd', name: 'مطبخ أم العبد', rating: 4.9, image: alAbdImage,
    bio: 'من سنين طويلة وهي بتحضّر أطيب وصفات المونة والأكلات البيتية بحب.' },
  { id: 'umm-khalil', name: 'أم خليل الشامية', rating: 5.0, image: khalilImage,
    bio: 'في حوش بيتها القديم، تحفظ أسرار المونة المنقولة جيلاً بعد جيل.' },
  { id: 'umm-sulaima', name: 'أم سليمى الحلبية', rating: 4.8, image: sulaimaImage,
    bio: 'تجمع بين نفس المطبخ الحلبي العريق ودفء السفرة العائلية العامرة.' },
  { id: 'umm-nader', name: 'أم نادر الحمصية', rating: 4.9, image: naderImage,
    bio: 'تستقبل كل موسم بصبر وشغف، وتصنع مونة تليق بلمّة الأحباب.' },
  { id: 'umm-talal', name: 'أم طلال الدمشقية', rating: 4.7, image: talalImage,
    bio: 'رائحة الياسمين وذكريات المطبخ البيتي ترافق كل وصفة تخرج من يديها.' },
  { id: 'umm-fawaz', name: 'أم فوّاز الساحلية', rating: 4.8, image: fawazImage,
    bio: 'حكاياتها تفيض بالبركة والبساطة، وتذكّرنا ببيوت القرية الدافئة.' },
]

export default function GrandmothersPages({ grandmothers = DEFAULT_GRANDMOTHERS }) {
  const [search, setSearch] = useState('')

  const visibleGrandmothers = useMemo(() => {
    const query = search.trim()
    return query ? grandmothers.filter((g) => g.name.includes(query)) : grandmothers
  }, [grandmothers, search])

  return (
    <>
      <GrandmothersIntro />
      <GrandmothersToolbar search={search} onSearchChange={setSearch} />
      <GrandmothersGrid
        grandmothers={visibleGrandmothers}
        onClearSearch={() => setSearch('')}
      />
    </>
  )
}
   
