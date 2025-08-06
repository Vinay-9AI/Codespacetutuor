export default function SimpleCenteredWithGradient() {
  return (
    <div className="relative isolate overflow-hidden bg-[var(--color-deep-space-blue)]">
      <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-balance text-[var(--color-space-white)] sm:text-5xl font-[var(--font-heading)]">
            Ready to Launch Your Space Career?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg/8 text-pretty text-[var(--color-space-white)]/80 font-[var(--font-body)]">
            Join thousands of students preparing for ISRO, DRDO, and space industry careers through interactive learning.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-4">
            <a
              href="#"
              className="rounded-md bg-[var(--color-stellar-gold)] px-6 py-3 text-sm font-semibold text-[var(--color-deep-space-blue)] shadow-lg hover:bg-[var(--color-stellar-gold)]/90 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-stellar-gold)] font-[var(--font-body)]"
            >
              Start Free Trial
            </a>
            <a 
              href="#" 
              className="rounded-md border border-[var(--color-stellar-gold)]/30 px-6 py-3 text-sm font-semibold text-[var(--color-stellar-gold)] hover:bg-[var(--color-stellar-gold)]/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-stellar-gold)] font-[var(--font-body)]"
            >
              Book Demo
            </a>
          </div>
        </div>
      </div>
      <svg
        viewBox="0 0 1024 1024"
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-256 -translate-x-1/2 mask-[radial-gradient(closest-side,white,transparent)]"
      >
        <circle r={512} cx={512} cy={512} fill="url(#space-gradient)" fillOpacity="0.4" />
        <defs>
          <radialGradient id="space-gradient">
            <stop stopColor="#FFD700" />
            <stop offset={0.5} stopColor="#4F46E5" />
            <stop offset={1} stopColor="#0B1426" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}