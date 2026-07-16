interface StatCardProps {
  /** Card label (e.g. "Active users"). */
  label: string
  /** Main stat value, rendered in monospace. */
  value: string
  /** Delta/trend text shown under the value (e.g. "+12% this week"). */
  delta: string
  /** CSS color applied to the `delta` text. */
  deltaColor: string
}

/** Dashboard stat card — label, monospace value, and a colored delta line. */
export default function StatCard({ label, value, delta, deltaColor }: StatCardProps) {
  return (
    <div
      style={{
        background: '#0e0f16',
        border: '1px solid oklch(20% 0.01 264)',
        borderRadius: '14px',
        padding: '22px',
      }}
    >
      <div style={{ fontSize: '13px', color: 'oklch(55% 0.02 264)', marginBottom: '10px' }}>
        {label}
      </div>
      <div
        style={{
          fontSize: '26px',
          fontWeight: 700,
          color: 'oklch(96% 0.01 264)',
          fontFamily: 'var(--font-jetbrains-mono)',
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: '12.5px', color: deltaColor, marginTop: '6px' }}>{delta}</div>
    </div>
  )
}
