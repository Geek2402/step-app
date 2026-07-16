import AppUpdateForm from '@/components/dashboard/apps/app-update-form'

/**
 * App update page — resolves the dynamic `id` route param and delegates
 * rendering to `AppUpdateForm`.
 * @param params - Promise resolving to the route params, containing the app `id`.
 */
export default async function AppUpdatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <AppUpdateForm id={id} />
}
