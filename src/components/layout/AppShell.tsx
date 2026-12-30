import { Outlet } from 'react-router';
import { BottomNav } from './BottomNav';
import { LeftNav } from './LeftNav';
import { TabletLeftNav } from './TabletLeftNav';
import { RightRail } from './RightRail';
import { TopNav } from './TopNav';
import { PhoneTopNav } from './PhoneTopNav';
import { Avatar } from '../ui/Avatar';
import { MenuIcon } from 'lucide-react';

export function AppShell() {
  return (
    <div className='max-w-335 mx-auto '>

      {/* Only only for medium and large screens */}
      <header className=" hidden md:flex max-w-335 sticky top-0 z-10   items-center
                             justify-between border-b bg-background/90 px-4
                             py-3 backdrop-blur h-16 md:pr-2 lg:pr-2">
        <p className="text-2xl font-black">
          B-<span className="text-brand-text">Social</span>
        </p>
        <TopNav/>
        <MenuIcon className='size-6 foreground lg:hidden'/>

      </header>
      <div
        className="mx-auto grid min-h-dvh w-full max-w-7xl grid-cols-1 gap-5
                    md:grid-cols-[12rem_minmax(0,1fr)]
                   lg:px-4 lg:grid-cols-[16rem_minmax(0,1fr)_18rem]"
      >
        <LeftNav />
        <TabletLeftNav/>
        

        <main className="min-w-0 pb-24 lg:pb-8 lg:pl-2">
          <header className="sticky max-w-12/12 top-0 z-10 flex items-center
                             justify-between border-b bg-background/90 px-2
                             py-3 backdrop-blur md:hidden">
            <Avatar src={"../../../public/5.jpg"} name='You' className='size-10'/>
            <PhoneTopNav/>
          </header>
          <div className="pt-4">
            <Outlet />
          </div>
        </main>

        <RightRail />
      </div>
      <BottomNav />
    </div>
  );
}
