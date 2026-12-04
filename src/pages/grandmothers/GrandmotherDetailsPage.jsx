import { Link, useNavigate, useParams } from 'react-router-dom'
import useGrandmotherDetails from '../../hooks/useGrandmotherDetails'
import GrandmotherProfile from './components/GrandmotherProfile/GrandmotherProfile'
import GrandmotherItemsSection from './components/GrandmotherItemsSection/GrandmotherItemsSection'

export default function GrandmotherDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: grandmother, isLoading, isError, error, refetch } = useGrandmotherDetails(id)
  const isNotFound = error?.response?.status === 404

  if (isLoading) {
    return (
      <p role="status" className="container section text-center">
        جارٍ تحميل مطبخ الجدّة…
      </p>
    )
  }

  if (isError || !grandmother) {
    return (
      <div className="container section grid justify-items-center gap-3 text-center">
        <p role="alert">
          {isNotFound ? 'مطبخ الجدّة غير موجود.' : 'تعذّر تحميل بيانات الجدّة.'}
        </p>

        {!isNotFound && (
          <button
            type="button"
            onClick={() => refetch()}
            className="min-h-11 rounded-full bg-(--color-primary) px-5 text-(--color-on-primary)"
          >
            إعادة المحاولة
          </button>
        )}

        <Link to="/grandmothers" className="text-(--color-accent) hover:underline">
          العودة إلى صفحة الجدّات
        </Link>
      </div>
    )
  }

  return (
    <>
      <GrandmotherProfile grandmother={grandmother} />

      {grandmother.items.length > 0 ? (
        <GrandmotherItemsSection
          id="dishes-title"
          title={`من مطبخ ${grandmother.name}`}
          items={grandmother.items}
          actionLabel="عرض التفاصيل"
          onAction={(item) => navigate(`/items/${item.id}`)}
        />
      ) : (
        <p className="container section text-center text-(--color-text-muted)">
          ما في أصناف معروضة بهالمطبخ حاليًا.
        </p>
      )}
    </>
  )
}