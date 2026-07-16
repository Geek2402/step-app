interface BarChartProps {
  /** Bars to render, each with a CSS height (e.g. `'60%'`) and an axis label. */
  bars: { height: string; label: string }[]
  /** CSS `background` value applied to every bar (e.g. a gradient). */
  gradient: string
}

/** Simple bottom-aligned bar chart with a label under each bar. */
export default function BarChart({ bars, gradient }: BarChartProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '160px' }}>
      {bars.map((bar, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            height: '100%',
            justifyContent: 'flex-end',
          }}
        >
          <div
            style={{
              width: '100%',
              borderRadius: '6px 6px 0 0',
              background: gradient,
              height: bar.height,
            }}
          />
          <div style={{ fontSize: '11.5px', color: 'oklch(50% 0.02 264)' }}>{bar.label}</div>
        </div>
      ))}
    </div>
  )
}
