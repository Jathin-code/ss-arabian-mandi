import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

export default function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={cn("font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl", className)}>
      {children}
    </h2>
  );
}
