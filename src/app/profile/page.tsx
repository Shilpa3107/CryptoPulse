'use client';
import {
  Coins,
  LayoutDashboard,
  Settings,
  User,
  Wallet,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Header } from '@/components/header';
import { Logo } from '@/components/icons';
import { placeholderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProfilePage() {
  const userAvatar = placeholderImages.find(img => img.id === 'user-avatar');
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/'} tooltip="Dashboard">
                  <div>
                    <LayoutDashboard />
                    <span className="font-headline">Dashboard</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/exchanges" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/exchanges'} tooltip="Exchanges">
                  <div>
                    <Coins />
                    <span className="font-headline">Exchanges</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/wallets" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/wallets'} tooltip="Wallets">
                  <div>
                    <Wallet />
                    <span className="font-headline">Wallets</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <Link href="/settings" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/settings'} tooltip="Settings">
                  <div>
                    <Settings />
                    <span className="font-headline">Settings</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/profile" passHref>
                <SidebarMenuButton asChild isActive={pathname === '/profile'}>
                  <div>
                    <Avatar className="size-8">
                      {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userAvatar.description} data-ai-hint={userAvatar.imageHint} />}
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                    <span className="font-headline">User</span>
                  </div>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold">User Profile</h1>
            <Card>
              <CardHeader>
                <CardTitle>Under Construction</CardTitle>
              </CardHeader>
              <CardContent>
                <p>This page is currently under construction. Please check back later!</p>
              </CardContent>
            </Card>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
