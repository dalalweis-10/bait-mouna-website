import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiCalendar, FiUser } from 'react-icons/fi'
import Button from '../../components/common/Button'
import ProfileBanner from './components/ProfileBanner'

const demoProfile = {
  fullName: 'ليلى الحمصي',
  email: 'layla@example.com',
  phone: '+963944123456',
}
const inputClass = 'mt-2 block min-h-12 w-full rounded-xl border border-(--color-border-soft) bg-(--color-input-bg) px-4 py-2 font-normal outline-none read-only:bg-(--color-surface-warm-2) focus:ring-2 focus:ring-(--color-primary)'
const navClass = 'flex min-h-11 items-center gap-3 rounded-xl px-4 py-2 font-semibold'

export default function ProfilePage() {
  const [profile, setProfile] = useState(demoProfile)
  const [draft, setDraft] = useState(demoProfile)
  const [editing, setEditing] = useState(false)
  const [avatar, setAvatar] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const nameInput = useRef(null)

  function startEditing() {
    if (!editing) {
      setDraft(profile)
      setEditing(true)
    }
    requestAnimationFrame(() => nameInput.current?.focus())
  }

  function previewAvatar(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      setAvatarError('اختر صورة JPG أو PNG أو WebP بحجم ٢ ميغابايت أو أقل.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      setAvatar(String(reader.result))
      setAvatarError('')
    }
    reader.onerror = () => setAvatarError('تعذّرت معاينة الصورة. جرّب صورة ثانية.')
    reader.readAsDataURL(file)
  }

  function save(event) {
    event.preventDefault()
    if (!editing || !draft.fullName.trim()) return
    setProfile({ ...draft, fullName: draft.fullName.trim(), phone: draft.phone.trim() })
    setEditing(false)
  }

  const values = editing ? draft : profile

  return (
    <main dir="rtl">
      <ProfileBanner profile={profile} avatar={avatar} onAvatar={previewAvatar} onEdit={startEditing} />
      {avatarError && <p role="alert" className="container pt-4 text-red-800">{avatarError}</p>}

      <div className="container grid max-w-5xl items-start gap-4 py-6 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6 md:py-9">
        <nav aria-label="أقسام الحساب" className="grid gap-2 rounded-(--radius-lg) border border-(--color-border-soft) bg-(--color-surface) p-2 shadow-sm sm:grid-cols-2 md:grid-cols-1 md:p-3">
          <span aria-current="page" className={navClass + ' bg-(--color-primary) text-white'}>
            <FiUser aria-hidden="true" /> معلوماتي الشخصية
          </span>
          <Link to="/subscriptions/mine" className={navClass + ' bg-(--color-surface-warm-2) text-(--color-primary-dark) transition-colors hover:bg-(--color-secondary)/45'}>
            <FiCalendar aria-hidden="true" /> اشتراكاتي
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
                <input ref={nameInput} value={values.fullName} readOnly={!editing}
                  className={inputClass} autoComplete="name" required maxLength={100} pattern=".*[^ ].*"
                  onChange={(event) => setDraft({ ...draft, fullName: event.target.value })} />
              </label>
              <label className="block min-w-0 font-semibold">
                البريد الإلكتروني
                <input type="email" dir="ltr" value={profile.email} readOnly className={inputClass + ' text-right'} />
              </label>
              <label className="block min-w-0 font-semibold">
                رقم الهاتف
                <input type="tel" dir="ltr" value={values.phone} readOnly={!editing}
                  className={inputClass + ' text-right'} autoComplete="tel" pattern="[+]?[0-9]{7,15}"
                  title="٧ إلى ١٥ رقمًا، ويمكن أن يبدأ بـ +"
                  onChange={(event) => setDraft({ ...draft, phone: event.target.value })} />
              </label>
            </div>

            {editing && (
              <div className="flex flex-wrap justify-end gap-3 border-t border-(--color-border-soft) pt-4">
                <Button onClick={() => setEditing(false)} variant="outline"
                  className="min-h-11 rounded-xl border border-(--color-border-soft) px-4 py-2 hover:bg-(--color-surface-warm-2)">إلغاء</Button>
                <Button type="submit"
                  className="min-h-11 rounded-xl bg-(--color-primary) px-5 py-2 font-semibold text-white hover:bg-(--color-primary-dark)">احفظ التعديلات</Button>
              </div>
            )}
          </form>
        </section>
      </div>
    </main>
  )
}
