export default function DashboardPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {['Revenue (MTD)', 'AP Aging', 'AR Aging'].map((kpi) => (
          <div key={kpi} className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
            <div className="text-sm text-slate-500">{kpi}</div>
            <div className="text-2xl font-bold text-brand-600 mt-2">$0</div>
          </div>
        ))}
      </div>
    </div>
  );
}
