const mockInventory = [
  { sku: 'SKU-1', warehouse: 'Main', qty: 25, uom: 'EA' },
];

export default function InventoryPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Inventory</h1>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-2 text-left">SKU</th>
              <th className="px-4 py-2 text-left">Warehouse</th>
              <th className="px-4 py-2 text-left">Qty</th>
              <th className="px-4 py-2 text-left">UoM</th>
            </tr>
          </thead>
          <tbody>
            {mockInventory.map((row) => (
              <tr key={row.sku} className="border-t border-slate-100">
                <td className="px-4 py-2">{row.sku}</td>
                <td className="px-4 py-2">{row.warehouse}</td>
                <td className="px-4 py-2">{row.qty}</td>
                <td className="px-4 py-2">{row.uom}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
