import { useId } from 'react'
import Box from '@mui/material/Box'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { Icon } from '../../../../shared/components/Icon'
import { StatusDot } from '../../../../shared/components/StatusDot'
import { useLocale } from '../../../../shared/i18n/useLocale'
import { architecture } from '../data'
import type { ArchNodeId } from '../types'

/*
 * Wide (desktop) layout of the diagram, drawn on a fixed 1152×400 canvas:
 * four 240px lanes, 64px gutters for the connectors.
 */
const laneBoxes = ['left-0', 'left-[304px]', 'left-[608px]', 'left-[912px]']
const laneMotion = ['lane-1', 'lane-2', 'lane-3', 'lane-4']

const nodeBoxes: Record<ArchNodeId, string> = {
  turnstile: 'left-4 top-16 h-[72px]',
  face: 'left-4 top-[168px] h-[72px]',
  pos: 'left-4 top-[272px] h-[72px]',
  api: 'left-[320px] top-[168px] h-[72px]',
  microservices: 'left-[320px] top-[288px] h-[72px]',
  hangfire: 'left-[624px] top-[168px] h-[72px]',
  rabbitmq: 'left-[624px] top-[288px] h-[72px]',
  sql: 'left-[928px] top-[168px] h-[192px] flex-col items-start justify-center p-4',
}

/** Plain connector segments (the device bus). */
const busLines = ['M224 100H272', 'M224 308H272', 'M272 100V308']
/** Directed connectors; the head sits at the end of the path. */
const arrows = [
  'M224 204H315', // devices → API
  'M424 240V283', // API → microservices
  'M528 204H619', // API → Hangfire
  'M528 312H619', // microservices → RabbitMQ
  'M624 336H533', // RabbitMQ → microservices
  'M832 204H923', // Hangfire → SQL
  'M832 324H923', // RabbitMQ → SQL
]

/** Desktop diagram: devices → services → messaging & jobs → data. */
export function ArchitectureDiagram() {
  const { t, l } = useLocale()
  const markerId = useId()
  const edgeLabels = [
    { text: t.dashboard.edgeSchedules, box: 'left-[540px] top-44' },
    { text: t.dashboard.edgePublishes, box: 'left-[540px] top-[284px]' },
    { text: t.dashboard.edgeConsumes, box: 'left-[540px] top-[348px]' },
    { text: t.dashboard.edgeJobs, box: 'left-[844px] top-44' },
    { text: t.dashboard.edgeWorkers, box: 'left-[844px] top-[296px]' },
  ]

  return (
    <Box role="group" aria-label={t.dashboard.architectureAria} className="relative h-[400px] w-[1152px]">
      {architecture.map((layer, index) => (
        <Box key={layer.id} className={`absolute top-0 h-[400px] w-60 rounded-xl bg-bg ${laneBoxes[index]}`}>
          <Typography
            component="p"
            className={`absolute left-4 top-[22px] w-52 font-mono text-[11px] leading-4 uppercase tracking-[0.08em] text-muted ${laneMotion[index]}`}
          >
            <Typography component="span" className="text-primary">
              {String(index + 1).padStart(2, '0')}
            </Typography>
            {'  '}
            {l(layer.title)}
          </Typography>
        </Box>
      ))}

      <svg
        aria-hidden="true"
        width="1152"
        height="400"
        viewBox="0 0 1152 400"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lane-arrows pointer-events-none absolute inset-0 overflow-visible text-arrow"
      >
        <defs>
          <marker id={markerId} orient="auto" markerWidth="5" markerHeight="5" refX="2" refY="2" overflow="visible">
            <path d="M0 0L4 2L0 4Z" fill="currentColor" stroke="none" />
          </marker>
        </defs>
        {busLines.map((d) => (
          <path key={d} d={d} />
        ))}
        {arrows.map((d) => (
          <path key={d} d={d} markerEnd={`url(#${markerId})`} />
        ))}
      </svg>

      {architecture.flatMap((layer, index) =>
        layer.nodes.map((node) => (
          <Stack
            direction="row"
            key={node.id}
            className={`absolute w-52 items-center gap-3 rounded-[10px] border bg-surface px-3.5 py-3 text-sm leading-5 ${
              node.isEntry ? 'border-primary' : 'border-line-strong'
            } ${nodeBoxes[node.id]} ${laneMotion[index]}`}
          >
            <Icon name={node.icon} size={node.id === 'sql' ? 24 : 20} className="text-primary" />
            <Typography component="span">
              <b className="font-semibold">{l(node.label)}</b>
              <br />
              <Typography component="span" className="text-[13px] text-muted">
                {l(node.detail)}
              </Typography>
            </Typography>
          </Stack>
        )),
      )}

      {edgeLabels.map(({ text, box }) => (
        <Typography
          component="span"
          key={box}
          className={`lane-arrows absolute w-[72px] text-center font-mono text-xs leading-4 text-muted ${box}`}
        >
          {text}
        </Typography>
      ))}

      <Typography
        component="p"
        className="lane-1 absolute left-4 top-[362px] flex w-52 items-center gap-2 font-mono text-[11px] leading-4 tracking-[0.04em] text-success"
      >
        <StatusDot size="sm" />
        {t.dashboard.realtime}
      </Typography>
    </Box>
  )
}
