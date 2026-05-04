import React from 'react';
import Link from 'next/link';
import { Server } from 'lucide-react';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      {/* Left side - Dynamic branding/graphics */}
      <div className="hidden lg:flex flex-1 flex-col justify-between bg-zinc-900 p-10 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--primary)] opacity-20"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        
        <div className="relative z-10 flex items-center gap-2">
          <div className="bg-[var(--primary)] text-white p-1.5 rounded-lg">
            <Server size={24} />
          </div>
          <span className="font-bold text-2xl tracking-tight">HostLab</span>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            Build, deploy, and scale with confidence.
          </h1>
          <p className="text-zinc-400 text-lg">
            Join thousands of developers who are already using HostLab to power their web applications, APIs, and databases.
          </p>
        </div>
        
        <div className="relative z-10 text-zinc-500 text-sm">
          &copy; {new Date().getFullYear()} HostLab Inc.
        </div>
      </div>
      
      {/* Right side - Auth form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24 bg-[var(--background)]">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div className="lg:hidden flex items-center gap-2 mb-8">
            <div className="bg-[var(--primary)] text-white p-1.5 rounded-lg">
              <Server size={24} />
            </div>
            <span className="font-bold text-2xl tracking-tight text-[var(--foreground)]">HostLab</span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
