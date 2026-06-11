export default function Header() {
  return (
    <header className="bg-slate-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Expense Tracker Pro
        </h1>

        <span className="text-sm text-slate-300">
          Personal Finance Dashboard
        </span>
      </div>
    </header>
  );
}