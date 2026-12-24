import { SITE } from '../data/site'

export default function SplashScreen({ error, onRetry }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-[#1E0045] px-6 text-center">
      <div className="flex flex-col items-center gap-6">
        <p className="serif text-6xl tracking-[0.22em] text-white">{SITE.shortName}</p>
        <div className="h-px w-40 overflow-hidden bg-[#330072]">
          <div className="h-full w-1/2 animate-pulse bg-[#F4C430]" />
        </div>
        {error ? (
          <>
            <p className="max-w-md text-sm leading-6 text-[#FFE8A3]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="rounded-full bg-[#F4C430] px-5 py-2 text-sm tracking-[0.18em] text-[#2D2A33] transition hover:bg-[#FFE8A3]"
            >
              RETRY
            </button>
          </>
        ) : (
          <p className="text-xs tracking-[0.32em] text-[#FFE8A3]">LOADING PORTFOLIO</p>
        )}
      </div>
    </div>
  )
}
