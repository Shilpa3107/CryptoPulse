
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
import { Badge } from '@/components/ui/badge';

const exchanges = [
  { id: 'coinbase', name: 'Coinbase', volume: '1.2B', coins: 249, description: 'Coinbase exchange logo' },
  { id: 'binance', name: 'Binance', volume: '7.3B', coins: 412, description: 'Binance exchange logo' },
  { id: 'kraken', name: 'Kraken', volume: '500M', coins: 247, description: 'Kraken exchange logo' },
  { id: 'kucoin', name: 'KuCoin', volume: '300M', coins: 831, description: 'KuCoin exchange logo' },
];


export default function ExchangesPage() {
  const userAvatar = placeholderImages.find(img => img.id === 'user-avatar');
  const pathname = usePathname();

  const exchangeImages = exchanges.map(exchange => {
    const placeholder = placeholderImages.find(p => p.id === exchange.id);
    return {
      ...exchange,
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
            <h1 className="text-2xl font-semibold">Exchanges</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {exchangeImages.map((exchange) => (
                <Card key={exchange.id}>
                  <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    {exchange.imageUrl && (
                       <Image src={exchange.imageUrl} alt={exchange.description} width={40} height={40} className="rounded-full" data-ai-hint={exchange.imageHint} />
                    )}
                    <CardTitle>{exchange.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div>
                      <p className="text-sm text-muted-foreground">24h Volume</p>
                      <p className="font-semibold">${exchange.volume}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Coins</p>
                      <p className="font-semibold">{exchange.coins}</p>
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
