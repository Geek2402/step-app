interface StatCardProps {
  label: string
  value: string
  delta: string
  deltaColor: string
}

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
