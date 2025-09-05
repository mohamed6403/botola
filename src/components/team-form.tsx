'use client';

import { useFormStatus } from 'react-dom';
import { useActionState, useEffect, useRef } from 'react';
import { saveTeam } from '@/lib/actions';
import type { League, Team } from '@/lib/types';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';

interface TeamFormProps {
  team: Team | null;
  leagues: League[];
  onFinished: (team: Team, isEdit: boolean) => void;
}

function SubmitButton({ team }: { team: Team | null }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Saving...' : team ? 'Save Changes' : 'Add Team'}
    </Button>
  );
}

export function TeamForm({ team, leagues, onFinished }: TeamFormProps) {
  const [state, formAction] = useActionState(saveTeam, null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success && state.team) {
      toast({
        title: 'Success!',
        description: `Team ${team ? 'updated' : 'added'} successfully.`,
      });
      onFinished(state.team, !!team);
    } else if (state?.error) {
       toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
  }, [state, onFinished, toast, team]);
  
  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state?.success]);


  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      {team?.id && <input type="hidden" name="id" value={team.id} />}
      
      <div className="space-y-1">
        <Label htmlFor="name">Team Name</Label>
        <Input id="name" name="name" defaultValue={team?.name} required />
        {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="logoUrl">Logo URL</Label>
        <Input id="logoUrl" name="logoUrl" defaultValue={team?.logoUrl} type="url" placeholder="https://example.com/logo.png" />
        {state?.errors?.logoUrl && <p className="text-sm text-destructive">{state.errors.logoUrl[0]}</p>}
      </div>

      <div className="space-y-1">
        <Label htmlFor="league">League</Label>
        <Select name="league" defaultValue={team?.league ?? leagues[0]?.name} required>
          <SelectTrigger>
            <SelectValue placeholder="Select a league" />
          </SelectTrigger>
          <SelectContent>
            {leagues.map((league) => (
              <SelectItem key={league.id} value={league.name}>
                {league.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {state?.errors?.league && <p className="text-sm text-destructive">{state.errors.league[0]}</p>}
      </div>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-1">
          <Label htmlFor="wins">Wins</Label>
          <Input id="wins" name="wins" type="number" defaultValue={team?.wins ?? 0} required />
          {state?.errors?.wins && <p className="text-sm text-destructive">{state.errors.wins[0]}</p>}
        </div>
        <div className="space-y-1">
          <Label htmlFor="draws">Draws</Label>
          <Input id="draws" name="draws" type="number" defaultValue={team?.draws ?? 0} required />
          {state?.errors?.draws && <p className="text-sm text-destructive">{state.errors.draws[0]}</p>}
        </div>
        <div className="space-y-1">
          <Label htmlFor="losses">Losses</Label>
          <Input id="losses" name="losses" type="number" defaultValue={team?.losses ?? 0} required />
          {state?.errors?.losses && <p className="text-sm text-destructive">{state.errors.losses[0]}</p>}
        </div>
      </div>

      {state?.error && (
         <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
                {state.error}
            </AlertDescription>
        </Alert>
      )}

      <SubmitButton team={team} />
    </form>
  );
}
