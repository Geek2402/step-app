import AdminSidebar from '@/components/admin/admin-sidebar'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        background: '#0a0b0f',
        color: 'oklch(90% 0.01 264)',
        position: 'relative',
      }}
    >
      <AdminSidebar />
      <main style={{ flex: 1, padding: '36px 48px', overflowY: 'auto' }}>
        {children}
      </main>
    </div>
  )
}
