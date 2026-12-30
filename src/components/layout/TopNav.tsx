import { NavLink } from 'react-router';
import { cn } from '@/lib/cn';
import { topNavItems } from './nav-items';

export function TopNav() {
  return (
    <nav
      aria-label="Main"
      className="hidden lg:inline-block"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-4">
        {topNavItems.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              aria-label={label}
              className={"flex flex-col items-center gap-1 py-2 "}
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
