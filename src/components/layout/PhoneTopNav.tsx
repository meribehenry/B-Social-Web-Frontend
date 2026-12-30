import { NavLink } from 'react-router';
import { cn } from '@/lib/cn';
import { phoneTopNavItems } from './nav-items';

export function PhoneTopNav() {
  return (
    <nav
      aria-label="Main"
      className="md:hidden"
    >
      <ul className="mx-auto grid max-w-xl grid-cols-1">
        {phoneTopNavItems.map(({ to, label, icon: Icon }) => (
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
                  <Icon className={cn('size-8', isActive && 'text-brand')} />
                  {/* <p className={cn("text-sm", isActive && "font-extrabold text-brand")}>{label}</p> */}
                      
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
