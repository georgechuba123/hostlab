'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Database, Plus, Search, MoreVertical, Copy } from 'lucide-react';

export default function DatabasesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Databases</h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Create and manage your managed databases.</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} />
          Create Database
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {[
          { name: 'marketing-prod-db', engine: 'PostgreSQL 15', status: 'Running', storage: '2.4 GB / 10 GB', region: 'us-east-1' },
          { name: 'api-cache', engine: 'Redis 7', status: 'Running', storage: '124 MB / 1 GB', region: 'us-east-1' },
          { name: 'legacy-data', engine: 'MySQL 8', status: 'Stopped', storage: '8.1 GB / 20 GB', region: 'eu-west-1' },
        ].map((db, i) => (
          <div key={i} className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-sm flex flex-col">
            <div className="p-5 border-b border-[var(--border)] flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--primary)]/10 text-[var(--primary)] flex items-center justify-center">
                  <Database size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)]">{db.name}</h3>
                  <p className="text-xs text-[var(--muted-foreground)]">{db.engine}</p>
                </div>
              </div>
              <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                <MoreVertical size={16} />
              </button>
            </div>
            
            <div className="p-5 flex-1 bg-[var(--background)] flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[var(--muted-foreground)]">Status</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    db.status === 'Running' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    'bg-[var(--muted)] text-[var(--muted-foreground)]'
                  }`}>
                    {db.status === 'Running' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>}
                    {db.status}
                  </span>
                </div>
                <div className="flex flex-col gap-1 items-end">
                  <span className="text-xs font-medium text-[var(--muted-foreground)]">Region</span>
                  <span className="text-sm text-[var(--foreground)]">{db.region}</span>
                </div>
              </div>
              
              <div className="mt-2 mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[var(--muted-foreground)]">Storage</span>
                  <span className="font-medium text-[var(--foreground)]">{db.storage}</span>
                </div>
                <div className="w-full bg-[var(--muted)] rounded-full h-1.5">
                  <div className={`h-1.5 rounded-full ${db.status === 'Running' ? 'bg-[var(--primary)]' : 'bg-[var(--muted-foreground)]'}`} style={{ width: db.storage.includes('8.1') ? '40%' : db.storage.includes('2.4') ? '24%' : '12%' }}></div>
                </div>
              </div>
              
              <div className="mt-auto pt-4 border-t border-[var(--border)]">
                <Button variant="outline" size="sm" className="w-full gap-2 text-xs h-8">
                  <Copy size={12} />
                  Connection String
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
