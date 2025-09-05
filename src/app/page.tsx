import { getLeagues, getTeams } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LeagueTable } from '@/components/league-table';
import type { League, Team } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function Home() {
  const teams = await getTeams();
  const leagues = await getLeagues();

  const teamsByLeague = leagues.reduce(
    (acc, league) => {
      acc[league.name] = teams.filter((team) => team.league === league.name);
      return acc;
    },
    {} as Record<string, Team[]>
  );

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow container mx-auto py-8 px-4">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-headline">
            Gridiron Standings
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Your live source for football league tables.
          </p>
        </header>

        <Card>
          <CardContent className="p-2 sm:p-4">
            <Tabs defaultValue={leagues[0]?.name} className="w-full">
              <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 h-auto sm:h-10">
                {leagues.map((league) => (
                  <TabsTrigger key={league.id} value={league.name}>
                    {league.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              {leagues.map((league) => (
                <TabsContent key={league.id} value={league.name} className="mt-4">
                  <LeagueTable teams={teamsByLeague[league.name] || []} />
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
        </Card>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        <p>
          For administrative access,{' '}
          <Button variant="link" asChild className="p-0 h-auto">
            <Link href="/admin">click here</Link>
          </Button>
          .
        </p>
      </footer>
    </div>
  );
}
