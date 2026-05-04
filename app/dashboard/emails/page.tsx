'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Mail, Plus, Settings } from 'lucide-react';

export default function EmailsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Emails</h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Manage email accounts and forwarding for your domains.</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} />
          Create Email
        </Button>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
              <tr>
                <th className="px-6 py-4 font-medium">Email Address</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Target / Storage</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[
                { address: 'hello@marketing-site.com', type: 'Mailbox', target: '2.1 GB / 5 GB', status: 'Active' },
                { address: 'support@marketing-site.com', type: 'Forwarder', target: 'george@example.com', status: 'Active' },
                { address: 'admin@marketing-site.com', type: 'Mailbox', target: '0.1 GB / 5 GB', status: 'Active' },
              ].map((email, i) => (
                <tr key={i} className="hover:bg-[var(--muted)]/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Mail size={16} className="text-[var(--muted-foreground)]" />
                      <span className="font-medium text-[var(--foreground)]">{email.address}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--muted-foreground)]">
                    <span className="px-2 py-1 bg-[var(--muted)] rounded-md text-xs">{email.type}</span>
                  </td>
                  <td className="px-6 py-4 text-[var(--muted-foreground)]">{email.target}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-[var(--foreground)]">{email.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Settings size={14} />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
