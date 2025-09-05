import { getLeagues, getTeams } from '@/lib/data';
import { AdminDashboard } from '@/components/admin-dashboard';

export default async function AdminPage() {
  const teams = await getTeams();
  const leagues = await getLeagues();

  return (
    <div>
      <AdminDashboard initialTeams={teams} initialLeagues={leagues} />
    </div>
  );
}
