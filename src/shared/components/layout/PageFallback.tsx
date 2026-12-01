import LinearProgress from '@mui/material/LinearProgress'

/** Shown in the content area while a lazy page chunk loads. */
export function PageFallback() {
  return (
    <div role="status" aria-busy="true" className="flex flex-col gap-4">
      <LinearProgress className="h-0.5 rounded-full bg-transparent" />
      <div className="h-48 animate-pulse rounded-xl border border-line bg-surface" />
      <div className="h-32 animate-pulse rounded-xl border border-line bg-surface" />
    </div>
  )
}
