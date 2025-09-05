'use client';

import { useFormStatus } from 'react-dom';
import { useRef, useState } from 'react';
import { saveLeague } from '@/lib/actions';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import type { League } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { AlertCircle } from 'lucide-react';

interface LeagueFormProps {
  onFinished: (league: League) => void;
}

interface FormState {
  errors?: {
    name?: string[];
  };
  error?: string;
  success?: boolean;
  league?: League;
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Saving...' : 'Add League'}
    </Button>
  );
}

export function LeagueForm({ onFinished }: LeagueFormProps) {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<FormState | null>(null);

  const handleAction = async (formData: FormData) => {
    const result = await saveLeague(null, formData);
    setState(result);

    if (result.success && result.league) {
      toast({
        title: 'Success!',
        description: 'League added successfully.',
      });
      formRef.current?.reset();
      onFinished(result.league);
    } else if (result.error) {
      toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: result.error,
      });
    }
  };

  return (
    <form ref={formRef} action={handleAction} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">League Name</Label>
        <Input id="name" name="name" required />
        {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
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

      <SubmitButton />
    </form>
  );
}
