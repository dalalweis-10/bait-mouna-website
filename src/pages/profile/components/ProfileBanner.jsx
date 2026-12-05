import { FiCamera, FiEdit2, FiUser } from 'react-icons/fi'
import Button from '../../../components/common/Button'

export default function ProfileBanner({ profile, avatar, onAvatar, onEdit }) {
  return (
    <section className="container max-w-5xl pt-6 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-5 rounded-(--radius-xl) border border-(--color-border-soft) bg-(--color-surface-warm-2) p-5 sm:p-6">
        <div className="flex min-w-0 items-center gap-4">
          <div className="relative shrink-0">
            <div className="grid size-18 place-items-center overflow-hidden rounded-full border-2 border-(--color-primary) bg-(--color-surface) text-(--color-primary) sm:size-22">
              {avatar
                ? <img src={avatar} alt="صورة الملف الشخصي" className="size-full object-cover" />
                : <FiUser aria-hidden="true" size={30} />}
            </div>
            <label className="absolute -bottom-1 -end-2 grid size-11 cursor-pointer place-items-center rounded-full border border-(--color-border-soft) bg-(--color-surface) text-(--color-primary) shadow-sm transition-colors hover:bg-(--color-surface-warm-2) focus-within:ring-2 focus-within:ring-(--color-primary)">
              <input type="file" accept=".jpg,.jpeg,.png,.webp" aria-label="غيّر صورة الحساب"
                className="sr-only" onChange={onAvatar} />
              <FiCamera aria-hidden="true" size={17} />
            </label>
          </div>
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-bold text-(--color-primary-dark) sm:text-3xl">{profile.fullName}</h1>
            <p className="mt-1 break-all text-sm"><bdi>{profile.email}</bdi></p>
          </div>
        </div>

        <Button onClick={onEdit} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-(--color-primary) px-4 py-2 font-semibold text-white transition-colors hover:bg-(--color-primary-dark)">
          <FiEdit2 aria-hidden="true" size={16} /> عدّل الملف الشخصي
        </Button>
      </div>
    </section>
  )
}
