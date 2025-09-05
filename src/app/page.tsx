import { getLeagues, getTeams } from '@/lib/data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LeagueTable } from '@/components/league-table';
import type { Team } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield } from 'lucide-react';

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
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-card border-b sticky top-0 z-20">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold text-primary font-headline"
          >
            <Shield className="h-7 w-7" />
            <span>Gridiron Standings</span>
          </Link>
          <nav>
            <Link href="/admin" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
              Admin Panel
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto py-8 px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary font-headline">
            League Standings
          </h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Your live source for football league tables.
          </p>
        </div>

        {leagues.length > 0 ? (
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
        ) : (
          <Card className="flex items-center justify-center h-60">
            <p className="text-muted-foreground">No leagues available.</p>
          </Card>
        )}
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Gridiron Standings. All rights reserved.</p>
      </footer>
    </div>
  );
}
