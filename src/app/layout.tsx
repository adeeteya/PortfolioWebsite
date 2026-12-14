
import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { Suspense } from 'react';
import { FirebaseAnalytics } from '@/components/firebase-analytics';
import { Inter, Space_Grotesk } from 'next/font/google';
import { cn } from '@/lib/utils';

const fontInter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const fontSpaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: 'Aditya Ramesh | Senior Software Engineer',
  description: 'Explore Aditya Ramesh’s Flutter apps, open-source projects, and experience building mobile products and backend services with TypeScript and AWS.',
  alternates: { canonical: 'https://adeeteya.me/' },
  icons: {
    icon: '/aditya_logo.webp',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn(fontInter.variable, fontSpaceGrotesk.variable)}>
      <head />
      <body className="font-body antialiased">
        <Suspense fallback={null}>
          <FirebaseAnalytics />
        </Suspense>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
