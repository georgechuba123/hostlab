'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Server, LayoutDashboard, Globe, AppWindow, Database, Mail, CreditCard, Settings, UserCircle, Bell, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const navItems = [
  { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Domains', href: '/dashboard/domains', icon: Globe },
  { name: 'Apps', href: '/dashboard/apps', icon: AppWindow },
  { name: 'Databases', href: '/dashboard/databases', icon: Database },
  { name: 'Emails', href: '/dashboard/emails', icon: Mail },
  { name: 'Billing', href: '/dashboard/billing', icon: CreditCard },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[var(--muted)]/30 flex flex-col">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[var(--background)] border-b border-[var(--border)]">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 mr-6">
              <div className="bg-[var(--primary)] text-white p-1.5 rounded-lg">
                <Server size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:block">HostLab</span>
            </Link>
            <div className="h-6 w-px bg-[var(--border)] hidden sm:block mr-4" />
            <div className="flex items-center gap-2 text-sm">
              <div className="w-6 h-6 rounded bg-gradient-to-br from-purple-500 to-indigo-500 text-white flex items-center justify-center font-bold text-xs">
                G
              </div>
              <span className="font-medium text-[var(--foreground)]">George's Team</span>
              <span className="px-2 py-0.5 rounded bg-[var(--muted)] text-xs text-[var(--muted-foreground)]">Pro</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" className="w-9 h-9 p-0 rounded-full">
              <Bell size={18} />
            </Button>
            <div className="w-8 h-8 rounded-full bg-[var(--muted)] border border-[var(--border)] flex items-center justify-center overflow-hidden">
              <UserCircle size={24} className="text-[var(--muted-foreground)]" />
            </div>
          </div>
        </div>
        
        {/* Horizontal Navigation */}
        <div className="container mx-auto px-4 overflow-x-auto no-scrollbar">
          <nav className="flex space-x-1 py-3 min-w-max">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/dashboard');
              const Icon = item.icon;
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive 
                      ? 'bg-[var(--primary)]/10 text-[var(--primary)]' 
                      : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)]'
                  }`}
                >
                  <Icon size={18} className={isActive ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
