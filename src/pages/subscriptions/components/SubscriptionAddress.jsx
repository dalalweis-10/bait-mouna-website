import { FiCheck, FiMapPin, FiPlus } from 'react-icons/fi'
import Button from '../../../components/common/Button'

const inputClass = 'min-h-11 w-full rounded-lg border border-(--color-border-soft) bg-white px-3'

function AddressDetails({ address }) {
  return (
    <span className="grid gap-0.5">
      <strong>{address.label}</strong>
      <span className="text-sm break-words">{address.city}، {address.addressLine}</span>
    </span>
  )
}

export default function SubscriptionAddress({
  addresses, addAddress, rows, selected, panel, setPanel, onSelect, disabled,
}) {
  const locked = disabled || addAddress.isPending

  function save(event) {
    event.preventDefault()
    if (locked) return
    const values = new FormData(event.currentTarget)

    addAddress.mutate({
      label: 'عنواني',
      country: 'SY',
      city: values.get('city').trim(),
      addressLine: values.get('addressLine').trim(),
    }, {
      onSuccess: (result) => onSelect((result?.data ?? result)?.id ?? null),
    })
  }

  return (
    <section className="grid gap-3 border-t border-(--color-border-soft) pt-4" aria-labelledby="subscription-address">
      <h3 id="subscription-address" className="flex items-center gap-2 text-lg font-bold">
        <FiMapPin aria-hidden="true" />
        عنوان الاشتراك
      </h3>

      {addresses.isPending && <p role="status" className="text-sm">جارٍ تحميل عناوينك…</p>}

      {addresses.isError && (
        <div className="grid justify-items-start gap-2">
          <p role="alert" className="text-sm">تعذّر تحميل عناوينك المحفوظة.</p>
          <Button variant="outline" onClick={() => addresses.refetch()}>أعد المحاولة</Button>
        </div>
      )}

      {addresses.isSuccess && panel === 'add' && (
        <form onSubmit={save} className="grid gap-3 rounded-xl bg-(--color-surface-warm-2) p-3">
          <label className="grid gap-1 text-sm">
            المدينة في سوريا
            <input className={inputClass} name="city" autoComplete="address-level2" required pattern={'.*\\S.*'}
              maxLength={100} disabled={locked} />
          </label>
          <label className="grid gap-1 text-sm">
            الحي والشارع ورقم المبنى
            <input className={inputClass} name="addressLine" autoComplete="address-line1" required pattern={'.*\\S.*'}
              maxLength={255} disabled={locked} />
          </label>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" disabled={locked}>{addAddress.isPending ? 'جارٍ الحفظ…' : 'احفظ العنوان'}</Button>
            <Button variant="outline" disabled={locked} onClick={() => setPanel(rows.length && !selected ? 'choose' : null)}>إلغاء</Button>
          </div>
          {addAddress.isError && <p role="alert" className="text-sm">تعذّر حفظ العنوان. تحقّق من البيانات وحاول مرة أخرى.</p>}
        </form>
      )}

      {addresses.isSuccess && panel !== 'add' && (
        <>
          {selected && panel !== 'choose' ? (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-(--color-surface-warm-2) p-3">
              <AddressDetails address={selected} />
              <Button variant="outline" disabled={locked} onClick={() => setPanel('choose')}>غيّر العنوان</Button>
            </div>
          ) : (
            <>
              {rows.length ? (
                <ul className="grid gap-2">
                  {rows.map(address => (
                    <li key={address.id}>
                      <Button variant="outline" className="w-full !justify-between text-start" disabled={locked}
                        onClick={() => onSelect(address.id)}>
                        <AddressDetails address={address} />
                        {address.id === selected?.id && <FiCheck aria-hidden="true" />}
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : <p className="text-sm">أضف عنوانك مرة واحدة لاستخدامه في اشتراكاتك القادمة.</p>}
              <Button variant="outline" className="justify-self-start" disabled={locked} onClick={() => {
                addAddress.reset()
                setPanel('add')
              }}>
                <FiPlus aria-hidden="true" /> أضف عنوانًا
              </Button>
            </>
          )}
        </>
      )}
    </section>
  )
}
