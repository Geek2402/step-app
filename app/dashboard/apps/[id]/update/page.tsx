import AppUpdateForm from '@/components/dashboard/apps/app-update-form'

export default async function AppUpdatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return <AppUpdateForm id={id} />
}
