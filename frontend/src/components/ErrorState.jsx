export default function ErrorState({ message, onRetry }) {
  return (
    <div className="mx-auto my-20 max-w-lg rounded-3xl border border-[#E6E0F0] bg-white px-6 py-10 text-center">
      <p className="serif text-3xl text-[#330072]">Unable to load this page</p>
      <p className="mt-4 text-sm leading-6 text-[#7A7385]">{message}</p>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-full bg-[#F4C430] px-5 py-2 text-sm tracking-[0.16em] text-[#2D2A33]"
        >
          TRY AGAIN
        </button>
      ) : null}
    </div>
  )
}
