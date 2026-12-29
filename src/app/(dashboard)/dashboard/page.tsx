import { requireAuth, getActiveMembership } from '@/lib/auth/server'
import { hasPermission } from '@/lib/permissions'
import { redirect } from 'next/navigation'
import UnauthorizedMessage from '@/components/UnauthorizedMessage'
import Dashboard from '@/components/templates/dashboard/Dashboard'

export default async function DashboardPage() {
  await requireAuth()
  const membership = await getActiveMembership()
  if (!membership) redirect('/login')

  const allowed = await hasPermission(membership.organization_id, 'dashboard.read');
  if (!allowed) {
    return <UnauthorizedMessage />;
  }

  return <Dashboard />
}


