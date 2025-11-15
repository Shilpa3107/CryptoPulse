import { Wallet } from 'lucide-react';

export const Logo = () => (
  <div className="flex items-center gap-2 py-2 text-lg font-bold text-sidebar-foreground">
    <Wallet className="h-7 w-7 text-accent" />
    <span className="font-headline">CryptoPulse</span>
  </div>
);
