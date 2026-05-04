'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Palette, Check } from 'lucide-react';

const PRESET_COLORS = [
  { name: 'Blue', value: '#2563eb' },
  { name: 'Purple', value: '#7c3aed' },
  { name: 'Rose', value: '#e11d48' },
  { name: 'Orange', value: '#ea580c' },
  { name: 'Green', value: '#16a34a' },
  { name: 'Teal', value: '#0d9488' },
  { name: 'Zinc', value: '#52525b' },
];

export default function SettingsPage() {
  const [primaryColor, setPrimaryColor] = useState('#2563eb');
  
  // Try to load current color from root styles on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const root = document.documentElement;
      const current = getComputedStyle(root).getPropertyValue('--primary').trim();
      if (current && current.startsWith('#')) {
        setPrimaryColor(current);
      }
    }
  }, []);

  const handleColorChange = (color: string) => {
    setPrimaryColor(color);
    if (typeof window !== 'undefined') {
      document.documentElement.style.setProperty('--primary', color);
    }
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">Settings</h1>
        <p className="text-[var(--muted-foreground)] text-sm mt-1">Manage your account settings and preferences.</p>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[var(--border)]">
          <h2 className="text-lg font-semibold text-[var(--foreground)] flex items-center gap-2">
            <Palette size={20} className="text-[var(--primary)]" />
            Appearance & Branding
          </h2>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">Customize the primary color of your dashboard. This is the dynamic color setting requested.</p>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <label className="text-sm font-medium text-[var(--foreground)] block mb-3">
              Theme Primary Color
            </label>
            <div className="flex flex-wrap gap-4">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handleColorChange(color.value)}
                  className="relative w-12 h-12 rounded-full border-2 border-transparent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--foreground)] focus:ring-offset-[var(--background)] transition-transform hover:scale-110 flex items-center justify-center shadow-sm"
                  style={{ backgroundColor: color.value, borderColor: primaryColor === color.value ? 'var(--foreground)' : 'transparent' }}
                  title={color.name}
                >
                  {primaryColor === color.value && <Check size={20} className="text-white" />}
                </button>
              ))}
              
              <div className="relative flex items-center justify-center w-12 h-12 rounded-full border border-[var(--border)] overflow-hidden focus-within:ring-2 focus-within:ring-[var(--foreground)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--background)]">
                <input 
                  type="color" 
                  value={primaryColor}
                  onChange={(e) => handleColorChange(e.target.value)}
                  className="absolute inset-[-10px] w-[200%] h-[200%] cursor-pointer opacity-0"
                  title="Custom Color"
                />
                <div 
                  className="w-full h-full pointer-events-none" 
                  style={{ 
                    background: `conic-gradient(red, yellow, lime, aqua, blue, magenta, red)` 
                  }}
                />
              </div>
            </div>
            
            <div className="mt-8 p-6 border border-[var(--border)] rounded-lg bg-[var(--muted)]/30 flex items-center justify-between">
              <div>
                <h3 className="font-medium text-[var(--foreground)]">Preview Elements</h3>
                <p className="text-sm text-[var(--muted-foreground)]">See how the color looks.</p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline">Secondary Action</Button>
                <Button>Primary Action</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[var(--border)]">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Profile Information</h2>
          <p className="text-sm text-[var(--muted-foreground)] mt-1">Update your account profile details.</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="First Name" defaultValue="George" />
            <Input label="Last Name" defaultValue="Developer" />
          </div>
          <Input label="Email Address" type="email" defaultValue="george@example.com" />
          <div className="pt-4 flex justify-end">
            <Button>Save Changes</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
