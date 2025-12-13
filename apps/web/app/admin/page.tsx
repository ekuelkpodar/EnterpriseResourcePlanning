export default function AdminPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Admin</h1>
      <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
        <h2 className="text-sm font-semibold">Users & Roles</h2>
        <p className="text-slate-600 text-sm mt-2">Manage RBAC, permissions, and audit logs here.</p>
      </div>
    </div>
  );
}
