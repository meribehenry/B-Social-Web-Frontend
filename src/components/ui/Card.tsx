import { cn } from '@/lib/cn';
 
export function Card({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      className={cn('rounded-xl border bg-card p-4', className)}
      {...props}
    />
  );
}
