import { FiMic, FiPause, FiPlay } from 'react-icons/fi'
import useAudioPlayer from '../../../../hooks/useAudioPlayer'

const formatTime = (seconds) => {
  const s = Math.max(0, Math.floor(seconds || 0))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

export default function GrandmotherStory({ story }) {
  const { text, audioSrc } = story ?? {}
  const { audioRef, playing, currentTime, duration, toggle, seek, hasAudio } = useAudioPlayer(audioSrc)

  if (!story) return null

  return (
    <>
      <p className="mt-(--space-3) text-[length:var(--font-caption)] leading-[2] text-(--color-text-secondary) md:text-[length:var(--font-label-2)]">
        {text}
      </p>

      <div className="mt-(--space-3) flex w-full max-w-[340px] items-center gap-(--space-3) rounded-full border border-(--color-border-soft) bg-(--color-surface-warm-2) p-0.5 ps-(--space-3)">
        <FiMic size={14} className="shrink-0 text-(--color-accent)" aria-hidden="true" />

        <input
          type="range"
          dir="ltr"
          min={0}
          max={duration || 0}
          step={0.1}
          value={currentTime}
          onChange={(e) => seek(Number(e.target.value))}
          disabled={!hasAudio}
          aria-label="موضع التشغيل"
          className="block h-4 min-w-0 flex-1 accent-(--color-accent) disabled:opacity-60"
        />

        <span dir="ltr" className="whitespace-nowrap text-[length:var(--font-caption)] text-(--color-text-muted)">
          {formatTime(currentTime)} / {formatTime(duration)}
        </span>

        <button
          type="button"
          onClick={toggle}
          disabled={!hasAudio}
          aria-label={playing ? 'إيقاف الحكاية' : 'تشغيل الحكاية'}
          className="interactive-button flex size-7 shrink-0 items-center justify-center rounded-full bg-(--color-primary) text-(--color-on-primary) hover:bg-(--color-primary-dark) disabled:cursor-not-allowed disabled:opacity-60"
        >
          {playing ? <FiPause size={13} /> : <FiPlay size={13} />}
        </button>
      </div>

      {hasAudio && <audio ref={audioRef} src={audioSrc} preload="metadata" />}
    </>
  )
}