import { cn } from '@/lib/cn';
 
type AvatarProps = { src: string | null; name: string; className?: string };
 
export const Avatar = ({ src, name, className }: AvatarProps) => {
  if (!src) {
    return (
      <span
        aria-hidden
        className={cn(
          'inline-flex size-10 shrink-0 items-center justify-center',
          'rounded-full bg-muted font-medium text-muted-foreground',
          className,
        )}
      >
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt=""
      className={cn('size-10 shrink-0 rounded-full object-cover', className)}
    />
  );
}
