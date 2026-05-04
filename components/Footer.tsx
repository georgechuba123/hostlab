import React from "react";
import Link from "next/link";
import { Server } from "lucide-react";
import { Twitter, Github, Linkedin } from "@/components/Icons";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background)] py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-[var(--primary)] text-[var(--primary-foreground)] p-1.5 rounded-lg">
                <Server size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight text-[var(--foreground)]">
                HostLab
              </span>
            </Link>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
              Professional web app deployment, high-performance hosting, and
              seamless domain registration all in one unified platform.
            </p>
            <div className="flex gap-4 mt-2">
              <Link
                href="#"
                className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
              >
                <Twitter size={18} />
              </Link>
              <Link
                href="#"
                className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
              >
                <Github size={18} />
              </Link>
              <Link
                href="#"
                className="text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
              >
                <Linkedin size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4">
              Products
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  App Hosting
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Managed Databases
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Domain Registration
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Business Email
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4">
              Resources
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Documentation
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  API Reference
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Community
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-[var(--foreground)] mb-4">
              Company
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="#"
                  className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[var(--border)] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            &copy; {new Date().getFullYear()} HostLab Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
            <span className="flex h-2 w-2 rounded-full bg-green-500"></span>
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
