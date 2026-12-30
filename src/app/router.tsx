import { createBrowserRouter } from 'react-router';
import { AppShell } from '@/components/layout/AppShell';
 
export const router = createBrowserRouter([
  { path: '/styleguide', lazy: () => import('@/pages/StyleGuidePage') },
  {
    element: <AppShell />,
    children: [
      { index: true, lazy: () => import('@/pages/HomePage') },
      { path: 'search', lazy: () => import('@/pages/SearchPage') },
      {
        path: 'notifications',
        lazy: () => import('@/pages/NotificationsPage'),
      },
      { path: 'u/:handle', lazy: () => import('@/pages/ProfilePage') },
      { path: 'settings', lazy: () => import('@/pages/SettingsPage') },
      { path: 'post/:postId', lazy: () => import('@/pages/PostPage') },
      { path: '*', lazy: () => import('@/pages/NotFoundPage') },
    ],
  },
]);
