import { Link, useSearchParams } from 'react-router-dom'

const occasionTypes = [
  'حفل زفاف',
  'حفل تخرّج',
  'عيد ميلاد',
  'تجمّع عائلي',
  'مناسبة أخرى',
]

const fieldClass =
  'min-h-11 w-full rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-2'

export default function CartPage() {
  const [searchParams] = useSearchParams()
  const isOccasion = searchParams.get('type') === 'occasion'

  return (
    <div dir="rtl" className="bg-(--color-background) py-8 text-(--color-text) md:py-12">
      <div className="container">
        {isOccasion && (
          <Link to="/occasions" className="text-(--color-primary) underline">
            المناسبات والهدايا
          </Link>
        )}

        <h1 className="my-5 font-heading text-3xl md:text-5xl">سلة التسوق</h1>

        <section className="rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) p-5 md:p-8">
          <h2 className="font-heading text-2xl">عناصر الطلب</h2>
          <p className="mt-2 text-(--color-text-secondary)">السلة فاضية حاليًا.</p>
        </section>

        {isOccasion && (
          <section aria-labelledby="occasion-heading" className="mt-5 rounded-(--radius-lg) border border-(--color-border) bg-(--color-background-alt) p-5 md:p-8">
            <h2 id="occasion-heading" className="mb-4 font-heading text-2xl">
              تفاصيل المناسبة
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2">
                نوع المناسبة
                <select className={fieldClass} defaultValue="">
                  <option value="" disabled>اختاروا نوع المناسبة</option>
                  {occasionTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </label>

              <label className="grid gap-2">
                تاريخ المناسبة
                <input type="date" className={fieldClass} />
              </label>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}