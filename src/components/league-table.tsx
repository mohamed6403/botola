import Image from 'next/image';
import type { Team } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import { Badge } from './ui/badge';

interface LeagueTableProps {
  teams: Team[];
}

export function LeagueTable({ teams }: LeagueTableProps) {
  const sortedTeams = [...teams].sort(
    (a, b) => b.points - a.points || (b.wins - b.draws) - (a.wins - a.draws) || a.name.localeCompare(b.name)
  );

  if (sortedTeams.length === 0) {
    return (
      <Card className="flex items-center justify-center h-40">
        <p className="text-muted-foreground">No teams in this league yet.</p>
      </Card>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12 text-center">#</TableHead>
            <TableHead>Team</TableHead>
            <TableHead className="text-center">GP</TableHead>
            <TableHead className="text-center">W</TableHead>
            <TableHead className="text-center">D</TableHead>
            <TableHead className="text-center">L</TableHead>
            <TableHead className="text-center">Pts</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedTeams.map((team, index) => (
            <TableRow key={team.id}>
              <TableCell className="text-center font-medium">
                <Badge variant={index < 4 ? 'default' : 'secondary'} className="w-6 h-6 flex items-center justify-center rounded-full">
                  {index + 1}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-4">
                  <Image
                    src={team.logoUrl}
                    alt={`${team.name} logo`}
                    width={24}
                    height={24}
                    className="rounded-full object-cover"
                    data-ai-hint="team logo"
                  />
                  <span className="font-medium">{team.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-center">{team.gamesPlayed}</TableCell>
              <TableCell className="text-center text-green-600 font-medium">{team.wins}</TableCell>
              <TableCell className="text-center text-yellow-600 font-medium">{team.draws}</TableCell>
              <TableCell className="text-center text-red-600 font-medium">{team.losses}</TableCell>
              <TableCell className="text-center font-bold text-primary">{team.points}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
