import Link from 'next/link';
import { LayoutDashboard, Users, Package, ShoppingCart, Warehouse, FileText, Settings, Shield } from 'lucide-react';

const nav = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/customers', label: 'Customers', icon: Users },
  { href: '/vendors', label: 'Vendors', icon: Users },
  { href: '/products', label: 'Products', icon: Package },
  { href: '/sales-orders', label: 'Sales Orders', icon: ShoppingCart },
  { href: '/inventory', label: 'Inventory', icon: Warehouse },
  { href: '/accounting', label: 'Accounting', icon: FileText },
  { href: '/admin', label: 'Admin', icon: Shield },
  { href: '/settings', label: 'Settings', icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 hidden md:block">
      <div className="p-4 font-bold text-lg text-brand-600">ERP</div>
      <nav className="px-2 space-y-1">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600"
          >
            <item.icon size={18} />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
