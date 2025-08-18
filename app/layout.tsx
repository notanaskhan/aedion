import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { cn } from '@/lib/utils';
import '@/app/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'AI Chief of Staff Dashboard',
    template: '%s | AI CoS Dashboard',
  },
  description: 'A modern, responsive dashboard for managing tickets, teams and projects.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body
        className={cn(
          inter.className,
          'min-h-screen bg-gradient-to-br from-purple-950/60 via-indigo-900/80 to-purple-950/60 text-white antialiased'
        )}
      >
        {children}
      </body>
    </html>
  );
}