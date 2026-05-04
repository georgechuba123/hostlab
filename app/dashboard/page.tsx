'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { AppWindow, Globe, Database, Activity, ArrowUpRight, Plus, Server, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function DashboardOverview() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Overview</h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Here's what's happening with your projects today.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Globe size={16} />
            Add Domain
          </Button>
          <Button className="gap-2 shadow-sm">
            <Plus size={16} />
            New Project
          </Button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Apps', value: '12', icon: AppWindow, trend: '+2 this month', color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { title: 'Active Domains', value: '8', icon: Globe, trend: 'All healthy', color: 'text-green-500', bg: 'bg-green-500/10' },
          { title: 'Databases', value: '3', icon: Database, trend: '45% storage used', color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { title: 'Current Bill', value: '$45.00', icon: Activity, trend: 'Next invoice in 12 days', color: 'text-orange-500', bg: 'bg-orange-500/10' },
        ].map((stat, i) => (
          <div key={i} className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-[var(--muted-foreground)]">{stat.title}</p>
                <h3 className="text-2xl font-bold text-[var(--foreground)] mt-1">{stat.value}</h3>
              </div>
              <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
                <stat.icon size={20} />
              </div>
            </div>
            <p className="text-xs text-[var(--muted-foreground)] mt-4">{stat.trend}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* Recent Deployments */}
        <div className="lg:col-span-2 bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-[var(--border)] flex justify-between items-center">
            <h2 className="font-semibold text-[var(--foreground)]">Recent Deployments</h2>
            <Link href="/dashboard/apps" className="text-sm text-[var(--primary)] hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="p-0 flex-1">
            <table className="w-full text-sm text-left">
              <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Project</th>
                  <th className="px-5 py-3 font-medium">Environment</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {[
                  { name: 'marketing-site', env: 'Production', status: 'Ready', time: '2m ago', url: 'marketing-site.com' },
                  { name: 'api-backend', env: 'Production', status: 'Building', time: 'In progress', url: 'api.marketing-site.com' },
                  { name: 'admin-dashboard', env: 'Preview', status: 'Failed', time: '1h ago', url: 'pr-42.admin.com' },
                  { name: 'docs-portal', env: 'Production', status: 'Ready', time: '5h ago', url: 'docs.marketing-site.com' },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-[var(--muted)]/30 transition-colors">
                    <td className="px-5 py-3">
                      <div className="font-medium text-[var(--foreground)]">{item.name}</div>
                      <div className="text-xs text-[var(--muted-foreground)] mt-0.5">{item.url}</div>
                    </td>
                    <td className="px-5 py-3 text-[var(--muted-foreground)]">{item.env}</td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        item.status === 'Ready' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                        item.status === 'Building' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {item.status === 'Ready' && <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-1.5"></span>}
                        {item.status === 'Building' && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5 animate-pulse"></span>}
                        {item.status === 'Failed' && <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span>}
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right text-[var(--muted-foreground)]">{item.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Status / Quick Actions */}
        <div className="flex flex-col gap-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-[var(--foreground)] mb-4">System Status</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Server size={16} className="text-[var(--muted-foreground)]" />
                  <span className="text-sm font-medium text-[var(--foreground)]">Edge Network</span>
                </div>
                <span className="flex items-center text-xs text-green-600 dark:text-green-500 font-medium">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-1.5"></span> Operational
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Database size={16} className="text-[var(--muted-foreground)]" />
                  <span className="text-sm font-medium text-[var(--foreground)]">Databases</span>
                </div>
                <span className="flex items-center text-xs text-green-600 dark:text-green-500 font-medium">
                  <span className="w-2 h-2 rounded-full bg-green-500 mr-1.5"></span> Operational
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity size={16} className="text-[var(--muted-foreground)]" />
                  <span className="text-sm font-medium text-[var(--foreground)]">Build Cluster</span>
                </div>
                <span className="flex items-center text-xs text-yellow-600 dark:text-yellow-500 font-medium">
                  <span className="w-2 h-2 rounded-full bg-yellow-500 mr-1.5"></span> Degraded
                </span>
              </div>
            </div>
            
            <div className="mt-5 pt-4 border-t border-[var(--border)]">
              <div className="flex gap-2 items-start bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 p-3 rounded-lg text-xs">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <p>We are currently experiencing delays in build times for the EU-West region. Our team is investigating.</p>
              </div>
            </div>
          </div>
          
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-[var(--foreground)] mb-4">Resource Usage</h2>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--muted-foreground)]">Bandwidth</span>
                  <span className="font-medium text-[var(--foreground)]">450 GB / 1 TB</span>
                </div>
                <div className="w-full bg-[var(--muted)] rounded-full h-2">
                  <div className="bg-[var(--primary)] h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[var(--muted-foreground)]">Build Minutes</span>
                  <span className="font-medium text-[var(--foreground)]">120 / 500</span>
                </div>
                <div className="w-full bg-[var(--muted)] rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '24%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
