import { NavLink } from 'react-router';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { cn } from '@/lib/cn';
import { tabletLeftNavItems } from './nav-items';
import { Avatar } from '../ui/Avatar';

export function TabletLeftNav() {
  return (
    <nav
      aria-label="Main"
      className="hidden md:flex sticky top-16  h-dvh flex-col gap-1 py-5 pl-2 lg:hidden"
    >
      <div className='border rounded-md px-2 py-4'>
        <div className='flex flex-col gap-1 items-center'>

          <Avatar src="../../../public/5.jpg" name="Henry" className='size-20 mb-2' />
          <h5 className='font-extrabold'>Meribe Henry</h5>
          <p className='text-base mb-2.5'>@meribehenry</p>
          {/* <h5 className='font-extrabold'>Meribe Henry</h5>
          <p className='text-base mb-2.5'>@meribehenry</p>
          <div className='flex gap-2'>
            <p className='text-sm'>101 followers</p>
            <p className='text-sm'>500 followings</p>
          </div> */}
        </div>
        <hr className='mt-2 mb-4'/>


        {tabletLeftNavItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-5 rounded-full px-4 py-3 text-base mb-1',
                'transition-colors hover:bg-muted',
                isActive && 'bg-muted font-bold',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={cn('size-6', isActive && 'text-brand')} />
                <p>{label}</p>
              </>
              
            )}
          </NavLink>
          
        ))}
      </div>

      <div className="mt-auto px-2">
        <ThemeToggle />
      </div>
    </nav>
  );
}
