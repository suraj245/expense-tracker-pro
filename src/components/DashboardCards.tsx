type DashboardCardsProps = {
  totalExpenses: number;
  highestExpense: number;
  lowestExpense: number;
  totalTransactions: number;
};

export default function DashboardCards({
  totalExpenses,
  highestExpense,
  lowestExpense,
  totalTransactions,
}: DashboardCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-slate-100">
        <h3 className="text-slate-500 font-medium">Total Expenses</h3>
        <p className="text-3xl font-bold mt-2 text-slate-800">
          ₹{totalExpenses}
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-slate-100">
        <h3 className="text-slate-500 font-medium">Highest Expense</h3>
        <p className="text-3xl font-bold mt-2 text-slate-800">
          ₹{highestExpense}
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-slate-100">
        <h3 className="text-slate-500 font-medium">Lowest Expense</h3>
        <p className="text-3xl font-bold mt-2 text-slate-800">
          ₹{lowestExpense}
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 border border-slate-100">
        <h3 className="text-slate-500 font-medium">Transactions</h3>
        <p className="text-3xl font-bold mt-2 text-slate-800">
          {totalTransactions}
        </p>
      </div>

    </div>
  );
}






