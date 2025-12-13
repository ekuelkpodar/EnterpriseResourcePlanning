export default function SalesOrdersPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Sales Orders</h1>
        <button className="px-3 py-2 bg-brand-600 text-white rounded-md text-sm">New Order</button>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm text-sm text-slate-600">
        Inline line editing and status actions will live here. Use seeded data to demonstrate issue/fulfill/pay flows later.
      </div>
    </div>
  );
}
