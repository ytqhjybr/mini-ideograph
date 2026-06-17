import type { ReactNode } from 'react';
import { AppSidebar } from './app-sidebar';

export default function AppPagesLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-screen">
      <AppSidebar />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}