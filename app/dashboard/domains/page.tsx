'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Globe, Plus, Search, ExternalLink, ShieldCheck, AlertTriangle } from 'lucide-react';

export default function DomainsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Domains</h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Manage your custom domains and DNS settings.</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} />
          Add Domain
        </Button>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-4 border-b border-[var(--border)] bg-[var(--muted)]/30">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--muted-foreground)]" />
            <Input className="pl-9 h-9" placeholder="Search domains..." />
          </div>
        </div>
        <div className="p-0 overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
              <tr>
                <th className="px-6 py-4 font-medium">Domain</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Project</th>
                <th className="px-6 py-4 font-medium">Nameservers</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)]">
              {[
                { name: 'marketing-site.com', status: 'Active', project: 'marketing-site', ns: 'HostLab', ssl: true },
                { name: 'api.marketing-site.com', status: 'Active', project: 'api-backend', ns: 'HostLab', ssl: true },
                { name: 'george-dev.io', status: 'Pending Configuration', project: 'portfolio', ns: 'External', ssl: false },
              ].map((domain, i) => (
                <tr key={i} className="hover:bg-[var(--muted)]/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <Globe size={16} className="text-[var(--muted-foreground)]" />
                      <span className="font-medium text-[var(--foreground)]">{domain.name}</span>
                      <a href={`https://${domain.name}`} target="_blank" rel="noreferrer" className="text-[var(--muted-foreground)] hover:text-[var(--primary)]">
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5">
                      {domain.status === 'Active' ? (
                        <>
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          <span className="text-[var(--foreground)]">{domain.status}</span>
                        </>
                      ) : (
                        <>
                          <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                          <span className="text-[var(--foreground)]">{domain.status}</span>
                        </>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[var(--muted-foreground)]">{domain.project}</td>
                  <td className="px-6 py-4 text-[var(--muted-foreground)]">
                    <span className="px-2 py-1 bg-[var(--muted)] rounded-md text-xs">{domain.ns}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm">Manage</Button>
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
