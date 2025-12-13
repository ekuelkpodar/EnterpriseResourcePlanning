import { UserCircle, Search } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-14 border-b border-slate-200 bg-white flex items-center px-4 justify-between">
      <div className="flex items-center gap-2">
        <Search size={18} className="text-slate-500" />
        <input
          placeholder="Global search"
          className="w-64 border border-slate-200 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-200"
        />
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-700">
        <div className="hidden sm:block">
          Tenant: <span className="font-medium">Demo</span>
        </div>
        <UserCircle size={24} className="text-brand-600" />
      </div>
    </header>
  );
}
