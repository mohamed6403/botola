import { getTeams } from '@/lib/data';
import { AdminDashboard } from '@/components/admin-dashboard';

export default async function AdminPage() {
  const teams = await getTeams();

  return (
    <div>
      <AdminDashboard initialTeams={teams} />
    </div>
  );
}
