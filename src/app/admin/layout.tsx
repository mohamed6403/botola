import { handleLogout } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import Link from 'next/link';
import { Card } from '@/components/ui/card';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-card border-b sticky top-0 z-10">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/admin" className="text-xl font-bold text-primary font-headline">
            Admin Panel
          </Link>
          <form action={handleLogout}>
            <Button variant="ghost" type="submit" size="sm">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </form>
        </div>
      </header>
      <main className="flex-grow bg-background">
        <div className="container mx-auto py-8 px-4">{children}</div>
      </main>
    </div>
  );
}
