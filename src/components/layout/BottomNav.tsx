import { NavLink } from 'react-router';
import { cn } from '@/lib/cn';
import { phoneNavItems } from './nav-items';

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 border-t bg-background md:hidden"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-4">
        {phoneNavItems.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              aria-label={label}
              className="flex flex-col items-center gap-1 py-2"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'h-1 w-6 rounded-full',
                      isActive ? 'bg-accent' : 'bg-transparent',
                    )}
                  />
                  <Icon className={cn('size-6', isActive && 'text-brand')} />
                  <p className={cn("text-sm", isActive && "font-extrabold text-brand")}>{label}</p>
                  
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
