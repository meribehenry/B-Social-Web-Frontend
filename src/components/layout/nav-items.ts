import { Bell, Bookmark, DraftingCompassIcon, Home, House, LogOut, LogOutIcon, PlusSquareIcon, Search, Settings, User } from 'lucide-react';
 
export const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/search', label: 'Search', icon: Search },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/u/me', label: 'Profile', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings },
];
 

export const lgLeftNavItems = [
  { to: '/saved', label: 'Saved', icon: Bookmark},
  { to: '/draft', label: 'Drafts', icon: DraftingCompassIcon },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/logout', label: 'Log out', icon: LogOut },

];

export const topNavItems = [
  { to: '/', label: 'Home', icon: House },
  { to: '/create-post', label: 'Create', icon: PlusSquareIcon },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/u/me', label: 'You', icon: User },
  // { to: '/settings', label: 'Settings', icon: Settings },
];

export const phoneNavItems = [
  { to: '/', label: 'Home', icon: House },
  { to: '/create-post', label: 'Create', icon: PlusSquareIcon },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/u/me', label: 'You', icon: User },
  // { to: '/settings', label: 'Settings', icon: Settings },
];


export const phoneTopNavItems = [
  { to: '/settings', label: 'Settings', icon: Settings }
];



export const tabletLeftNavItems = [
  { to: '/', label: 'Home', icon: House },
  { to: '/create-post', label: 'Create', icon: PlusSquareIcon },
  { to: '/notifications', label: 'Notifications', icon: Bell },
  { to: '/u/me', label: 'You', icon: User },
  { to: '/settings', label: 'Settings', icon: Settings }
]




