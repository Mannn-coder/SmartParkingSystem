'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SidebarMenuButton } from '@/components/ui/sidebar';
import type { LucideIcon } from 'lucide-react';

type ActiveLinkProps = {
  href: string;
  children: React.ReactNode[];
};

export function ActiveLink({ href, children }: ActiveLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;

  const [Icon, Text] = children;
  
  const tooltipContent = typeof Text === 'object' && Text.props.children ? Text.props.children : '';

  return (
    <SidebarMenuButton asChild isActive={isActive} tooltip={tooltipContent}>
      <Link href={href}>
        {Icon}
        {Text}
      </Link>
    </SidebarMenuButton>
  );
}
