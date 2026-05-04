'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from './ui/Button';
import { Server, Globe, Cpu, Menu, X } from 'lucide-react';

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--background)]/80 backdrop-blur supports-[backdrop-filter]:bg-[var(--background)]/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex gap-6 items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-[var(--primary)] text-[var(--primary-foreground)] p-1.5 rounded-lg">
              <Server size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-[var(--foreground)]">HostLab</span>
          </Link>
          <nav className="hidden md:flex gap-6 ml-6">
            <Link href="#features" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">Features</Link>
            <Link href="#domains" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">Domains</Link>
            <Link href="#pricing" className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">Pricing</Link>
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex gap-4">
            <Link href="/auth/signin">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/signup">
              <Button variant="primary">Get Started</Button>
            </Link>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] shadow-lg absolute w-full">
          <nav className="flex flex-col p-4 space-y-4">
            <Link 
              href="#features" 
              className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors px-2 py-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link 
              href="#domains" 
              className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors px-2 py-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Domains
            </Link>
            <Link 
              href="#pricing" 
              className="text-sm font-medium text-[var(--foreground)] hover:text-[var(--primary)] transition-colors px-2 py-1"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Pricing
            </Link>
            <div className="flex flex-col gap-3 pt-4 border-t border-[var(--border)]">
              <Link href="/auth/signin" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
                <Button variant="ghost" className="w-full justify-center">Sign In</Button>
              </Link>
              <Link href="/auth/signup" onClick={() => setIsMobileMenuOpen(false)} className="w-full">
                <Button variant="primary" className="w-full justify-center">Get Started</Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
