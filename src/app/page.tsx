'use client';

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LeagueTable } from '@/components/league-table';
import type { Team, League } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [leagues, setLeagues] = useState<League[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const leaguesQuery = query(collection(db, 'leagues'), orderBy('name'));
    const leaguesUnsubscribe = onSnapshot(leaguesQuery, (snapshot) => {
      const leaguesData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as League[];
      setLeagues(leaguesData);
      setLoading(false);
    });

    const teamsQuery = query(collection(db, 'teams'));
    const teamsUnsubscribe = onSnapshot(teamsQuery, (snapshot) => {
      const teamsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Team[];
      setTeams(teamsData);
    });
    
    return () => {
      leaguesUnsubscribe();
      teamsUnsubscribe();
    };
  }, []);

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
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-sm font-medium text-muted-foreground hover:text-primary">
              Admin Panel
            </Link>
          </div>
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

        {loading ? (
           <Card>
            <CardContent className="p-2 sm:p-4 space-y-4">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-60 w-full" />
            </CardContent>
           </Card>
        ) : leagues.length > 0 ? (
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
            <p className="text-muted-foreground">No leagues available. Add one in the admin panel to get started.</p>
          </Card>
        )}
      </main>
      <footer className="py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Gridiron Standings. All rights reserved.</p>
      </footer>
    </div>
  );
}
