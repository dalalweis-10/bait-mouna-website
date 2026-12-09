import { FiCreditCard } from 'react-icons/fi'
import { avatarUrl } from '../../api/profileApi'
import { useSession } from '../../hooks/useAuth'
import { useProfile } from '../../hooks/useProfile'
import { useRef, useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { FiCalendar, FiShoppingBag, FiUser } from 'react-icons/fi'
import Button from '../../components/common/Button'
import ProfileBanner from './components/ProfileBanner'

function getError(error) {
  const message = error?.response?.data?.message
  if (typeof message === 'string') return message
  if (Array.isArray(message)) return message.join(' ')
  return 'تعذّر إكمال الطلب. حاول مرة ثانية.'
}
const inputClass = 'mt-2 block min-h-12 w-full rounded-xl border border-(--color-border-soft) bg-(--color-input-bg) px-4 py-2 font-normal outline-none read-only:bg-(--color-surface-warm-2) focus:ring-2 focus:ring-(--color-primary)'
const navClass = 'flex min-h-11 items-center gap-3 rounded-xl px-4 py-2 font-semibold'

export default function ProfilePage() {
  const session = useSession()
  if (!session) return <Navigate to="/login" replace />
  return <ConnectedProfile key={session.user.id} userId={session.user.id} />
}

function ConnectedProfile({ userId }) {
  const { profile: query, save: update, avatar: upload } = useProfile(userId)
  const profile = query.data
  const [draft, setDraft] = useState(null)
  const [editing, setEditing] = useState(false)
  const [notice, setNotice] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const nameInput = useRef(null)

  if (!profile && query.isPending) {
    return <p className="container py-8" role="status">جارٍ تحميل ملفك الشخصي…</p>
  }

  if (!profile) {
    return (
      <div className="container py-8">
        <p role="alert">{getError(query.error)}</p>
        <Button onClick={() => query.refetch()} className="mt-4 rounded-lg bg-(--color-primary) px-4 py-2 text-white">
          أعد المحاولة
        </Button>
      </div>
    )
  }

  const busy = update.isPending || upload.isPending

  function startEditing() {
    if (busy) return
    setNotice('')
    if (!editing) {
      setDraft({ fullName: profile.fullName, phone: profile.phone ?? '' })
      setEditing(true)
    }
    requestAnimationFrame(() => nameInput.current?.focus())
  }

  function previewAvatar(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || busy) return
    setNotice('')
    setAvatarError('')
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setAvatarError('اختر صورة JPG أو PNG أو WebP بحجم ٢ ميغابايت أو أقل.')
      return
    }

    upload.mutate(file, {
      onSuccess: () => setNotice('تم رفع الصورة.'),
      onError: (error) => setAvatarError(getError(error)),
    })
  }

  function save(event) {
    event.preventDefault()
    if (!editing || busy) return

    const fullName = draft.fullName.trim()
    const phone = draft.phone.replace(/[ ()-]/g, '')
    if (!fullName) return
    if ((!phone && profile.phone) || (phone && !/^[+]?[0-9]{7,15}$/.test(phone))) {
      setNotice('أدخل رقم هاتف صالحًا من ٧ إلى ١٥ رقمًا.')
      return
    }

    setNotice('')
    update.mutate({ fullName, ...(phone ? { phone } : {}) }, {
      onSuccess: () => {
        setEditing(false)
        setNotice('تم حفظ التعديلات.')
      },
    })
  }

  const values = editing ? draft : profile

  return (
    <main dir="rtl">
      <ProfileBanner profile={profile} avatar={avatarUrl(profile.profile?.avatarUrl)} onAvatar={previewAvatar} onEdit={startEditing} />
      {(notice || upload.isPending) && (
        <p role="status" className="container pt-4">{upload.isPending ? 'جارٍ رفع الصورة…' : notice}</p>
      )}
      {update.isError && editing && <p role="alert" className="container pt-4 text-red-800">{getError(update.error)}</p>}
      {avatarError && <p role="alert" className="container pt-4 text-red-800">{avatarError}</p>}

      <div className="container grid max-w-5xl items-start gap-3 py-4 sm:gap-4 sm:py-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6 md:py-9">
        <nav aria-label="أقسام الحساب" className="grid max-sm:grid-cols-2 gap-2 rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-2 shadow-sm sm:grid-cols-2 md:grid-cols-1 md:p-3">
          <span aria-current="page" className={navClass + ' bg-(--color-primary) text-white'}>
            <FiUser aria-hidden="true" /> معلوماتي الشخصية
          </span>
          <Link to="/subscriptions/mine" className={navClass + ' bg-(--color-surface-warm-2) text-(--color-primary-dark) transition-colors hover:bg-(--color-secondary)/45'}>
            <FiCalendar aria-hidden="true" /> اشتراكاتي
          </Link>
          <Link to="/orders" className={navClass + ' bg-(--color-surface-warm-2) text-(--color-primary-dark) hover:bg-(--color-secondary)/45'}>
            <FiShoppingBag aria-hidden="true" /> طلباتي
          </Link>
          <Link to="/occasions/requests" className={navClass + ' bg-(--color-surface-warm-2) text-(--color-primary-dark) hover:bg-(--color-secondary)/45'}>
            <FiCalendar aria-hidden="true" /> طلبات المناسبات
          </Link>
          <Link to="/wallet" className={navClass + ' bg-(--color-surface-warm-2) text-(--color-primary-dark) hover:bg-(--color-secondary)/45'}>
            <FiCreditCard aria-hidden="true" /> محفظتي
          </Link>
        </nav>

        <section aria-labelledby="profile-information" className="rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface) p-4 shadow-sm sm:p-7">
          <header className="mb-5 border-b border-(--color-border-soft) pb-3">
            <h2 id="profile-information" className="text-xl font-bold text-(--color-primary-dark) sm:text-2xl">معلوماتي الشخصية</h2>
          </header>

          <form onSubmit={save} className="grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block font-semibold sm:col-span-2">
                الاسم الكامل
                <input ref={nameInput} value={values.fullName} readOnly={!editing || busy}
                  className={inputClass} autoComplete="name" required maxLength={100} pattern=".*[^ ].*"
                  onChange={(event) => setDraft({ ...draft, fullName: event.target.value })} />
              </label>
              <label className="block min-w-0 font-semibold">
                البريد الإلكتروني
                <input type="email" dir="ltr" value={profile.email} readOnly className={inputClass + ' text-right'} />
              </label>
              <label className="block min-w-0 font-semibold">
                رقم الهاتف
                <input type="tel" dir="ltr" value={values.phone ?? ''} readOnly={!editing || busy}
                  className={inputClass + ' text-right'} autoComplete="tel"
                  title="٧ إلى ١٥ رقمًا، ويمكن أن يبدأ بـ +"
                  onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
              </label>
            </div>

            {editing && (
              <div className="flex flex-wrap justify-end gap-3 border-t border-(--color-border-soft) pt-4">
                <Button disabled={busy} onClick={() => { update.reset(); setNotice(''); setEditing(false) }} variant="outline"
                  className="min-h-11 rounded-xl border border-(--color-border-soft) px-4 py-2 hover:bg-(--color-surface-warm-2)">إلغاء</Button>
                <Button type="submit" disabled={busy}
                  className="min-h-11 rounded-xl bg-(--color-primary) px-5 py-2 font-semibold text-white hover:bg-(--color-primary-dark)">{update.isPending ? 'جارٍ الحفظ…' : 'احفظ التعديلات'}</Button>
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  )
}
