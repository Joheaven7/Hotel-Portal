import React from 'react';

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar placeholder */}
      <aside className="w-64 bg-surface border-r border-border p-4">
        <div className="text-sm text-text-secondary">Navigation</div>
      </aside>
      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
}
