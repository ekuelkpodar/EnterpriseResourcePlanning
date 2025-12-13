const mockVendors = [
  { name: 'Demo Vendor', code: 'VEND-DEMO', email: 'ap@example.com', status: 'Active' },
];

export default function VendorsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Vendors</h1>
        <button className="px-3 py-2 bg-brand-600 text-white rounded-md text-sm">New Vendor</button>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">Code</th>
              <th className="px-4 py-2 text-left">Email</th>
              <th className="px-4 py-2 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockVendors.map((vendor) => (
              <tr key={vendor.code} className="border-t border-slate-100">
                <td className="px-4 py-2">{vendor.name}</td>
                <td className="px-4 py-2 text-slate-500">{vendor.code}</td>
                <td className="px-4 py-2">{vendor.email}</td>
                <td className="px-4 py-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-blue-50 text-blue-700">{vendor.status}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
