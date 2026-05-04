'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';
import { CreditCard, Download, FileText } from 'lucide-react';

export default function BillingPage() {
  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Billing & Usage</h1>
          <p className="text-[var(--muted-foreground)] text-sm mt-1">Manage your billing information and view invoices.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-6">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-lg font-semibold text-[var(--foreground)]">Current Plan</h2>
                <p className="text-[var(--muted-foreground)] text-sm mt-1">You are currently on the Pro plan.</p>
              </div>
              <span className="bg-[var(--primary)]/10 text-[var(--primary)] text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full">Pro</span>
            </div>
            
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-extrabold text-[var(--foreground)]">$20.00</span>
              <span className="text-[var(--muted-foreground)]">/month</span>
            </div>
            
            <div className="flex gap-3">
              <Button>Change Plan</Button>
              <Button variant="outline">Cancel Subscription</Button>
            </div>
          </div>
          
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 border-b border-[var(--border)]">
              <h2 className="text-lg font-semibold text-[var(--foreground)]">Billing History</h2>
            </div>
            <div className="p-0 overflow-x-auto">
              <table className="w-full text-sm text-left whitespace-nowrap">
                <thead className="bg-[var(--muted)]/50 text-[var(--muted-foreground)] border-b border-[var(--border)]">
                  <tr>
                    <th className="px-6 py-4 font-medium">Date</th>
                    <th className="px-6 py-4 font-medium">Amount</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium text-right">Invoice</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {[
                    { date: 'May 1, 2026', amount: '$20.00', status: 'Paid' },
                    { date: 'Apr 1, 2026', amount: '$20.00', status: 'Paid' },
                    { date: 'Mar 1, 2026', amount: '$20.00', status: 'Paid' },
                  ].map((invoice, i) => (
                    <tr key={i} className="hover:bg-[var(--muted)]/30 transition-colors">
                      <td className="px-6 py-4 text-[var(--foreground)]">{invoice.date}</td>
                      <td className="px-6 py-4 text-[var(--foreground)]">{invoice.amount}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                          {invoice.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Download size={14} />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm p-6">
            <h2 className="text-lg font-semibold text-[var(--foreground)] mb-4">Payment Method</h2>
            <div className="flex items-center gap-4 p-4 border border-[var(--border)] rounded-lg mb-4">
              <div className="w-12 h-8 bg-slate-200 dark:bg-slate-800 rounded flex items-center justify-center">
                <CreditCard size={20} className="text-slate-500" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-[var(--foreground)] text-sm">Visa ending in 4242</p>
                <p className="text-xs text-[var(--muted-foreground)]">Expires 12/28</p>
              </div>
            </div>
            <Button variant="outline" fullWidth>Update Method</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
