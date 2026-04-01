'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/park-iq/user-nav';

const getPageTitle = (pathname: string) => {
  switch (pathname) {
    case '/dashboard':
      return 'Parking Dashboard';
    case '/predict-availability':
      return 'Predict Parking Availability';
    case '/recommend-spot':
      return 'Find the Perfect Spot';
    case '/profile':
      return 'My Profile & History';
    default:
      return 'ParkIQ';
  }
};

export function AppHeader() {
  const pathname = usePathname();
  const title = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-10 flex h-[57px] items-center justify-between border-b bg-background/80 px-4 backdrop-blur-xl md:px-6">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="md:hidden" />
        <h1 className="text-lg font-semibold tracking-tight">{title}</h1>
      </div>
      <UserNav />
    </header>
  );
}
