import AppSettings from '@/components/dashboard/apps/app-settings'

/**
 * App settings page — resolves the dynamic `id` route param and delegates
 * rendering to `AppSettings`.
 * @param params - Promise resolving to the route params, containing the app `id`.
 */
export default async function AppSettingsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <AppSettings id={id} />
}
