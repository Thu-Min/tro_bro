import React from 'react';
import type { ReactNode } from 'react';
import '@/app/globals.css';
import { bootstrapApp } from '@/lib/bootstrap';

export default function RootLayout({ children }: { children: ReactNode }) {
  bootstrapApp();

  return (
    <html lang="en">
      <body className="min-h-screen bg-surface text-ink antialiased">
        {children}
      </body>
    </html>
  );
}
