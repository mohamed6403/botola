'use client';

import { useState } from 'react';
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
import { deleteTeam } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface AdminDashboardProps {
  initialTeams: Team[];
}

export function AdminDashboard({ initialTeams }: AdminDashboardProps) {
  const [teams] = useState(initialTeams);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState<Team | null>(null);
  const { toast } = useToast();
  
  const leagues: League[] = ['La Liga', 'Premier League', 'Champions League'];

  const teamsByLeague = leagues.reduce(
    (acc, league) => {
      acc[league] = teams.filter((team) => team.league === league);
      return acc;
    },
    {} as Record<League, Team[]>
  );


  const handleAddClick = () => {
    setEditingTeam(null);
    setIsDialogOpen(true);
  };

  const handleEditClick = (team: Team) => {
    setEditingTeam(team);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteTeam(id);
      toast({
        title: 'Success',
        description: 'Team deleted successfully.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to delete team.',
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Team Management</h1>
        <Button onClick={handleAddClick}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Team
        </Button>
      </div>

      <Tabs defaultValue="La Liga">
        <TabsList>
            {leagues.map(league => <TabsTrigger key={league} value={league}>{league}</TabsTrigger>)}
        </TabsList>
        {leagues.map(league => (
            <TabsContent key={league} value={league}>
                <Card>
                    <CardHeader>
                        <CardTitle>{league} Teams</CardTitle>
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
                          {teamsByLeague[league].length > 0 ? (
                            teamsByLeague[league].map((team) => (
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
                                    <Button variant="ghost" size="icon" onClick={() => handleEditClick(team)}>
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
                                          <AlertDialogAction onClick={() => handleDelete(team.id)} className="bg-destructive hover:bg-destructive/90">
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

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingTeam ? 'Edit Team' : 'Add New Team'}</DialogTitle>
          </DialogHeader>
          <TeamForm team={editingTeam} onFinished={() => setIsDialogOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
