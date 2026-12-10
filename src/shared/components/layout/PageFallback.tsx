import Box from '@mui/material/Box'
import LinearProgress from '@mui/material/LinearProgress'
import Stack from '@mui/material/Stack'

/** Shown in the content area while a lazy page chunk loads. */
export function PageFallback() {
  return (
    <Stack role="status" aria-busy="true" className="mx-auto w-full max-w-[1216px] gap-6 px-5 py-24 md:px-8">
      <LinearProgress className="h-0.5 rounded-full bg-transparent" />
      <Box className="h-4 w-32 animate-pulse rounded bg-surface-2" />
      <Box className="h-14 max-w-[760px] animate-pulse rounded-lg bg-surface" />
      <Box className="h-48 animate-pulse rounded-2xl border border-line bg-surface" />
    </Stack>
  )
}