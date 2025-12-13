const mockCustomers = [
  { name: 'Demo Customer', code: 'CUST-DEMO', email: 'buyer@example.com', status: 'Active' },
];

export default function CustomersPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Customers</h1>
        <button className="px-3 py-2 bg-brand-600 text-white rounded-md text-sm">New Customer</button>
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
            {mockCustomers.map((cust) => (
              <tr key={cust.code} className="border-t border-slate-100">
                <td className="px-4 py-2">{cust.name}</td>
                <td className="px-4 py-2 text-slate-500">{cust.code}</td>
                <td className="px-4 py-2">{cust.email}</td>
                <td className="px-4 py-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-full bg-green-50 text-green-700"> {cust.status} </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
