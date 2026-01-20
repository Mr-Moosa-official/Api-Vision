"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, LayoutDashboard, List, Settings, Shield, Bot } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const userAvatar = PlaceHolderImages.find((img) => img.id === 'user-avatar');

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '#overview', label: 'Overview', icon: LayoutDashboard },
    { href: '#traffic', label: 'API Traffic', icon: BarChart3 },
    { href: '#routes', label: 'Routes', icon: Settings },
    { href: '#logs', label: 'Logs', icon: List },
    { href: '#anomalies', label: 'Anomalies', icon: Bot },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <Shield className="size-8 text-primary" />
          <h1 className="text-xl font-headline font-bold">API Vision</h1>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                // Since this is a single page dashboard, we don't need complex active state logic.
                // The first item is active by default for demonstration.
                isActive={item.href === '#overview'}
                className="justify-start"
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon className="size-4" />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9">
            {userAvatar && <AvatarImage data-ai-hint={userAvatar.imageHint} src={userAvatar.imageUrl} alt={userAvatar.description} />}
            <AvatarFallback>AV</AvatarFallback>
          </Avatar>
          <div className="group-data-[collapsible=icon]:hidden">
            <p className="font-semibold text-sm">Admin User</p>
            <p className="text-xs text-muted-foreground">admin@apivision.dev</p>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
