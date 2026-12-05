export default function OccasionsGiftsHero({ image }) {
  return (
    <section
      aria-labelledby="occasions-gifts-title"
      className="relative isolate grid min-h-64 items-center overflow-hidden bg-[var(--color-background-alt)] md:min-h-80"
    >
      <img
        src={image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover object-left"
        fetchPriority="high"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-l from-[var(--color-background-alt)] via-[var(--color-background-alt)]/95 to-transparent md:via-[var(--color-background-alt)]/70"
      />

      <div className="container mx-auto w-full px-4 py-12 md:px-8">
        <h1
          id="occasions-gifts-title"
          className="font-[var(--font-heading)] text-4xl leading-tight md:text-5xl"
        >
          المناسبات والهدايا
        </h1>
        <p className="mt-4 max-w-xs text-lg leading-relaxed md:max-w-sm">
          اختاروا مونة لضيافة مناسبتكم، أو ابعتوا صندوق هدية لحدا بتحبوه.
        </p>
      </div>
    </section>
  )
}