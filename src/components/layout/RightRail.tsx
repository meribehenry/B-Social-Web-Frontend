import { Card } from '@/components/ui/Card';
 
export function RightRail() {
  return (
    <aside className="sticky top-16 hidden h-dvh space-y-4 py-5 lg:block">
      <Card>
        <h2 className="text-xl">Trending</h2>
        <p className="pt-2 text-xs text-muted-foreground">Coming in Phase 8</p>
      </Card>
      <Card>
        <h2 className="text-xl">Who to follow</h2>
        <p className="pt-2 text-xs text-muted-foreground">Coming in Phase 8</p>
      </Card>
    </aside>
  );
}
