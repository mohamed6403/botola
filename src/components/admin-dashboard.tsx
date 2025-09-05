'use client';

import { useState, useEffect } from 'react';
import type { League, Team } from '@/lib/types';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { TeamForm } from './team-form';
import { Edit, PlusCircle, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import Image from 'next/image';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';
import { deleteLeague, deleteTeam } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LeagueForm } from './league-form';
import { useRouter } from 'next/navigation';

interface AdminDashboardProps {
  initialTeams: Team[];
  initialLeagues: League[];
}

export function AdminDashboard({ initialTeams, initialLeagues }: AdminDashboardProps) {
  const [teams, setTeams] = useState(initialTeams);
  const [leagues, setLeagues] = useState(initialLeagues);
  const [isTeamDialogOpen, setIsTeamDialogOpen] = useState(false);
  const [isLeagueDialogOpen, setIsLeagueDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const { toast } = useToast();
  const router = useRouter();

  useEffect(() => {
    setTeams(initialTeams);
  }, [initialTeams]);

  useEffect(() => {
    setLeagues(initialLeagues);
  }, [initialLeagues]);

  const handleTeamFormFinished = (savedTeam: Team, isEdit: boolean) => {
    if (isEdit) {
      setTeams(teams.map(t => t.id === savedTeam.id ? savedTeam : t));
    } else {
      setTeams([...teams, savedTeam]);
    }
    setIsTeamDialogOpen(false);
  };

  const handleLeagueFormFinished = (newLeague: League) => {
    setLeagues([...leagues, newLeague]);
    setIsLeagueDialogOpen(false);
  };

  const teamsByLeague = leagues.reduce(
    (acc, league) => {
      acc[league.name] = teams.filter((team) => team.league === league.name);
      return acc;
    },
    {} as Record<string, Team[]>
  );


  const handleAddTeamClick = () => {
    setEditingTeam(null);
    setIsTeamDialogOpen(true);
  };

  const handleEditTeamClick = (team: Team) => {
    setEditingTeam(team);
    setIsTeamDialogOpen(true);
  };

  const handleDeleteTeam = async (id: string) => {
    try {
      await deleteTeam(id);
      toast({
        title: 'Success',
        description: 'Team deleted successfully.',
      });
      // No need to manually update state, revalidation will trigger a re-render
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete team.',
      });
    }
  };
  
  const handleDeleteLeague = async (id: string) => {
    try {
      await deleteLeague(id);
      toast({
        title: 'Success',
        description: 'League and all its teams deleted successfully.',
      });
       // No need to manually update state, revalidation will trigger a re-render
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete league.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>League Management</CardTitle>
            <Button onClick={() => setIsLeagueDialogOpen(true)} size="sm">
              <PlusCircle className="mr-2 h-4 w-4" />
              Add League
            </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>League Name</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leagues.length > 0 ? (
                    leagues.map((league) => (
                      <TableRow key={league.id}>
                        <TableCell className="font-medium">{league.name}</TableCell>
                        <TableCell className="text-right">
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                <AlertDialogDescription>
                                  This action cannot be undone. This will permanently delete the league "{league.name}" and all associated teams.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction onClick={() => handleDeleteLeague(league.id)} className="bg-destructive hover:bg-destructive/90">
                                  Delete
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={2} className="text-center h-24">
                        No leagues found.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
      

      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold">Team Management</h2>
          <Button onClick={handleAddTeamClick} disabled={leagues.length === 0}>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add Team
          </Button>
        </div>
        {leagues.length > 0 ? (
          <Tabs defaultValue={leagues[0]?.name}>
            <TabsList>
                {leagues.map(league => <TabsTrigger key={league.id} value={league.name}>{league.name}</TabsTrigger>)}
            </TabsList>
            {leagues.map(league => (
                <TabsContent key={league.id} value={league.name}>
                    <Card>
                        <CardHeader>
                            <CardTitle>{league.name} Teams</CardTitle>
                        </CardHeader>
                        <CardContent>
                        <div className="overflow-x-auto">
                          <Table>
                            <TableHeader>
                              <TableRow>
                                <TableHead>Team</TableHead>
                                <TableHead className="text-center">W</TableHead>
                                <TableHead className="text-center">D</TableHead>
                                <TableHead className="text-center">L</TableHead>
                                <TableHead className="text-center">Pts</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                              </TableRow>
                            </TableHeader>
                            <TableBody>
                              {teamsByLeague[league.name]?.length > 0 ? (
                                teamsByLeague[league.name].map((team) => (
                                  <TableRow key={team.id}>
                                    <TableCell>
                                      <div className="flex items-center gap-3">
                                        <Image
                                          src={team.logoUrl}
                                          alt={`${team.name} logo`}
                                          width={24}
                                          height={24}
                                          className="rounded-full"
                                          data-ai-hint="team logo"
                                        />
                                        <span className="font-medium">{team.name}</span>
                                      </div>
                                    </TableCell>
                                    <TableCell className="text-center">{team.wins}</TableCell>
                                    <TableCell className="text-center">{team.draws}</TableCell>
                                    <TableCell className="text-center">{team.losses}</TableCell>
                                    <TableCell className="text-center font-bold">{team.points}</TableCell>
                                    <TableCell className="text-right">
                                      <div className="flex gap-2 justify-end">
                                        <Button variant="ghost" size="icon" onClick={() => handleEditTeamClick(team)}>
                                          <Edit className="h-4 w-4" />
                                        </Button>
                                        <AlertDialog>
                                          <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                                              <Trash2 className="h-4 w-4" />
                                            </Button>
                                          </AlertDialogTrigger>
                                          <AlertDialogContent>
                                            <AlertDialogHeader>
                                              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                              <AlertDialogDescription>
                                                This action cannot be undone. This will permanently delete the team "{team.name}".
                                              </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                                              <AlertDialogAction onClick={() => handleDeleteTeam(team.id)} className="bg-destructive hover:bg-destructive/90">
                                                Delete
                                              </AlertDialogAction>
                                            </AlertDialogFooter>
                                          </AlertDialogContent>
                                        </AlertDialog>
                                      </div>
                                    </TableCell>
                                  </TableRow>
                                ))
                              ) : (
                                <TableRow>
                                  <TableCell colSpan={6} className="text-center h-24">
                                    No teams in this league.
                                  </TableCell>
                                </TableRow>
                              )}
                            </TableBody>
                          </Table>
                          </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            ))}
          </Tabs>
        ) : (
           <Card className="flex items-center justify-center h-60">
             <p className="text-muted-foreground">Create a league to start adding teams.</p>
           </Card>
        )}
      </div>


      <Dialog open={isTeamDialogOpen} onOpenChange={setIsTeamDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingTeam ? 'Edit Team' : 'Add New Team'}</DialogTitle>
          </DialogHeader>
          <TeamForm leagues={leagues} team={editingTeam} onFinished={handleTeamFormFinished} />
        </DialogContent>
      </Dialog>
      
      <Dialog open={isLeagueDialogOpen} onOpenChange={setIsLeagueDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New League</DialogTitle>
          </DialogHeader>
          <LeagueForm onFinished={handleLeagueFormFinished} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
