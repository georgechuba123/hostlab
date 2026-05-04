'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { AppWindow, Plus, MoreVertical, ExternalLink } from 'lucide-react';
import { Github } from '@/components/Icons';

export default function AppsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Websites & Apps</h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Deploy and manage your web applications.</p>
        </div>
        <Button className="gap-2">
          <Plus size={16} />
          New Deployment
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-[var(--card)] p-4 rounded-xl border border-[var(--border)] shadow-sm">
        <div className="w-full sm:w-96">
          <Input placeholder="Search projects..." />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <select className="flex h-10 w-full sm:w-auto items-center justify-between rounded-md border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]">
            <option>All Frameworks</option>
            <option>Next.js</option>
            <option>React</option>
            <option>Vue</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { name: 'marketing-site', framework: 'Next.js', url: 'marketing-site.com', status: 'Ready', updated: '2 hours ago', repo: 'george/marketing-site' },
          { name: 'api-backend', framework: 'Node.js', url: 'api.marketing-site.com', status: 'Building', updated: 'Just now', repo: 'george/api-backend' },
          { name: 'docs-portal', framework: 'Docusaurus', url: 'docs.marketing-site.com', status: 'Ready', updated: '3 days ago', repo: 'george/docs-portal' },
          { name: 'blog-next', framework: 'Next.js', url: 'blog.marketing-site.com', status: 'Failed', updated: '1 week ago', repo: 'george/blog-next' },
        ].map((app, i) => (
          <div key={i} className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
            <div className="p-5 border-b border-[var(--border)] flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[var(--muted)] flex items-center justify-center text-[var(--foreground)]">
                  <AppWindow size={20} />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--foreground)]">{app.name}</h3>
                  <a href={`https://${app.url}`} target="_blank" rel="noreferrer" className="text-xs text-[var(--muted-foreground)] hover:text-[var(--primary)] flex items-center gap-1">
                    {app.url} <ExternalLink size={10} />
                  </a>
                </div>
              </div>
              <button className="text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
                <MoreVertical size={16} />
              </button>
            </div>
            
            <div className="p-5 flex-1 bg-[var(--background)] flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-[var(--muted-foreground)]">Framework</span>
                  <span className="text-sm text-[var(--foreground)]">{app.framework}</span>
                </div>
                <div className="flex flex-col gap-1 items-end">
                  <span className="text-xs font-medium text-[var(--muted-foreground)]">Status</span>
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    app.status === 'Ready' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                    app.status === 'Building' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                    'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {app.status}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between text-xs text-[var(--muted-foreground)] border-t border-[var(--border)] pt-4 mt-auto">
                <span className="flex items-center gap-1">
                  <Github size={12} />
                  {app.repo}
                </span>
                <span>{app.updated}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
