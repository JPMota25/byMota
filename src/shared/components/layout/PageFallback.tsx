import LinearProgress from '@mui/material/LinearProgress'

/** Shown in the content area while a lazy page chunk loads. */
export function PageFallback() {
  return (
    <div role="status" aria-busy="true" className="mx-auto flex w-full max-w-[1216px] flex-col gap-6 px-5 py-24 md:px-8">
      <LinearProgress className="h-0.5 rounded-full bg-transparent" />
      <div className="h-4 w-32 animate-pulse rounded bg-surface-2" />
      <div className="h-14 max-w-[760px] animate-pulse rounded-lg bg-surface" />
      <div className="h-48 animate-pulse rounded-2xl border border-line bg-surface" />
    </div>
  )
}
