export default function AccountingPage() {
  return (
    <div className="space-y-3">
      <h1 className="text-xl font-semibold">Accounting</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold text-sm">Chart of Accounts</h2>
          <p className="text-slate-600 text-sm mt-2">Accounts will render here once seeded.</p>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
          <h2 className="font-semibold text-sm">Recent Journal Entries</h2>
          <p className="text-slate-600 text-sm mt-2">Posting engine returns balanced lines only.</p>
        </div>
      </div>
    </div>
  );
}
