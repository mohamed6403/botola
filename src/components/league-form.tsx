
'use client';

import { useFormStatus } from 'react-dom';
import {  useEffect, useRef } from 'react';
import { useActionState } from 'react';
import { saveLeague } from '@/lib/actions';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from '@/hooks/use-toast';
import type { League } from '@/lib/types';

interface LeagueFormProps {
  onFinished: (league: League) => void;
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
  const [state, formAction] = useActionState(saveLeague, null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success && state.league) {
      toast({
        title: 'Success!',
        description: `League added successfully.`,
      });
      onFinished(state.league);
    } else if (state?.error) {
       toast({
        variant: 'destructive',
        title: 'An error occurred',
        description: state.error,
      });
    }
  }, [state, onFinished, toast]);
  
  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state?.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div className="space-y-1">
        <Label htmlFor="name">League Name</Label>
        <Input id="name" name="name" required />
        {state?.errors?.name && <p className="text-sm text-destructive">{state.errors.name[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
