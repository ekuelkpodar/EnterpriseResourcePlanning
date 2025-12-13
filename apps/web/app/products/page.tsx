const mockProducts = [
  { name: 'Demo Product', sku: 'SKU-1', uom: 'EA', price: '$100.00' },
];

export default function ProductsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Products</h1>
        <button className="px-3 py-2 bg-brand-600 text-white rounded-md text-sm">New Product</button>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden shadow-sm">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="px-4 py-2 text-left">Name</th>
              <th className="px-4 py-2 text-left">SKU</th>
              <th className="px-4 py-2 text-left">UoM</th>
              <th className="px-4 py-2 text-left">Price</th>
            </tr>
          </thead>
          <tbody>
            {mockProducts.map((product) => (
              <tr key={product.sku} className="border-t border-slate-100">
                <td className="px-4 py-2">{product.name}</td>
                <td className="px-4 py-2 text-slate-500">{product.sku}</td>
                <td className="px-4 py-2">{product.uom}</td>
                <td className="px-4 py-2 font-medium">{product.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
