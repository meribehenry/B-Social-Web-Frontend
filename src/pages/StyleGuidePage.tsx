import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Skeleton } from '@/components/ui/Skeleton';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
 
// full class names (Tailwind cannot see names built from pieces)
const swatches = [
  ['background', 'bg-background'], ['card', 'bg-card'],
  ['muted', 'bg-muted'], ['border', 'bg-border'],
  ['primary', 'bg-primary'], ['brand', 'bg-brand'],
  ['accent', 'bg-accent'], ['destructive', 'bg-destructive'],
];
 
export function StyleGuidePage() {
  return (
    <main className="mx-auto max-w-3xl space-y-8 p-5">
      <div className="flex items-center justify-between">
        <h1>Style guide</h1>
        <ThemeToggle />
      </div>
 
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {swatches.map(([name, cls]) => (
          <div key={name} className="space-y-1">
            <div className={'h-12 rounded-lg border ' + cls} />
            <p className="text-xs text-muted-foreground">{name}</p>
          </div>
        ))}
      </section>
 
      <section className="space-y-2">
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <h5>Heading 5</h5>
        <p>Body text at 16px with 1.5 line height.</p>
        <p className="text-xs text-muted-foreground">Small text, 12px.</p>
      </section>
 
      <section className="flex flex-wrap gap-3">
        <Button>Primary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
        <Button loading>Saving</Button>
        <Button disabled>Disabled</Button>
      </section>
 
      <Card className="space-y-2">
        <p className="font-semibold">A card</p>
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
        <span className="inline-block rounded-full bg-accent px-3 py-1
                         text-xs font-medium text-accent-foreground">
          New
        </span>
      </Card>
    </main>
  );
}
 
export const Component = StyleGuidePage;
