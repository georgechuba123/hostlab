'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';

export default function ResetPasswordPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <>
      <div>
        <Link href="/auth/signin" className="inline-flex items-center text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] mb-6 transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to sign in
        </Link>
        <h2 className="text-2xl font-bold leading-9 tracking-tight text-[var(--foreground)]">
          Reset your password
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--muted-foreground)]">
          Enter your email address and we'll send you a link to reset your password.
        </p>
      </div>

      <div className="mt-10">
        {isSubmitted ? (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/20 mb-4">
              <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-500" />
            </div>
            <h3 className="text-lg font-medium text-[var(--foreground)]">Check your email</h3>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              We've sent a password reset link to your email address.
            </p>
            <Button 
              className="mt-6" 
              fullWidth 
              variant="outline"
              onClick={() => setIsSubmitted(false)}
            >
              Try another email
            </Button>
          </div>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <Input 
              label="Email address"
              id="email" 
              name="email" 
              type="email" 
              autoComplete="email" 
              required 
            />

            <Button type="submit" fullWidth size="lg">
              Send reset link
            </Button>
          </form>
        )}
      </div>
    </>
  );
}
