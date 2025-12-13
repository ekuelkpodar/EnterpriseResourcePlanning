import './globals.css';
import { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { Sidebar } from '../components/sidebar';
import { Topbar } from '../components/topbar';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'ERP',
  description: 'Modular ERP',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen bg-slate-50">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Topbar />
            <main className="p-6 overflow-auto">{children}</main>
          </div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
