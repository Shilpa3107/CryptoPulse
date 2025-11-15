
'use client';
import {
  Coins,
  LayoutDashboard,
  Settings,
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
import Image from 'next/image';

const wallets = [
  { id: 'metamask', name: 'MetaMask', type: 'Software', description: 'MetaMask wallet logo' },
  { id: 'ledger', name: 'Ledger', type: 'Hardware', description: 'Ledger wallet logo' },
  { id: 'trezor', name: 'Trezor', type: 'Hardware', description: 'Trezor wallet logo' },
  { id: 'exodus', name: 'Exodus', type: 'Software', description: 'Exodus wallet logo' },
];

export default function WalletsPage() {
  const userAvatar = placeholderImages.find(img => img.id === 'user-avatar');
  const pathname = usePathname();

  const walletImages = wallets.map(wallet => {
    const placeholder = placeholderImages.find(p => p.id === wallet.id);
    return {
      ...wallet,
      imageUrl: placeholder?.imageUrl,
      imageHint: placeholder?.imageHint,
    }
  });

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
            <h1 className="text-2xl font-semibold">Wallets</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {walletImages.map((wallet) => (
                <Card key={wallet.id}>
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    {wallet.imageUrl && (
                       <Image src={wallet.imageUrl} alt={wallet.description} width={40} height={40} className="rounded-full" data-ai-hint={wallet.imageHint} />
                    )}
                    <CardTitle>{wallet.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <p className="text-sm text-muted-foreground">Type</p>
                      <p className="font-semibold">{wallet.type}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
