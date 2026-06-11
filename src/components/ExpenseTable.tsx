import React from "react";
import { useState } from "react";
import { Expense } from "../types/expense";

type ExpenseTableProps = {
  expenses: Expense[];
  onEditExpense: (expense: Expense) => void;
  onDeleteExpense: (id: string) => void;
};

export default function ExpenseTable({
  expenses,
  onEditExpense,
  onDeleteExpense,
}: ExpenseTableProps) {
  //Filtering expenses based on search term
  const [searchTerm, setSearchTerm] = useState("");
  const filteredExpenses = expenses.filter((expense) =>
    expense.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Sorting expenses based on date
  const [sortOrder, setSortOrder] = useState("asc");
  const sortedExpenses = [...filteredExpenses].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.amount - b.amount;
    }

    return b.amount - a.amount;
  });

  console.log("searchTerm:", searchTerm);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-slate-800">Expense Records</h2>

        <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
          {expenses.length} Records
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="div flex justify-start w-1/2">
          <div className="overflow-x-auto w-full">
            <form className="max-w-md mx-auto border border-0 shadow shadow-gray-300 rounded bg-white mb-4 text-black">
              <label
                htmlFor="search"
                className="block mb-2.5 text-sm font-medium text-heading sr-only "
              >
                Search
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                  <svg
                    className="w-4 h-4 text-body"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth={2}
                      d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                    />
                  </svg>
                </div>
                <input
                  type="search"
                  id="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="block w-full p-3 ps-9 bg-neutral-secondary-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body"
                  placeholder="Search"
                  required
                />
                <button
                  type="button"
                  className="bg-blue-500 absolute end-1.5 bottom-1.5 text-white bg-brand hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded text-xs px-3 py-1.5 focus:outline-none"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
        <div className="div">
          <div className="flex justify-end">
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="p-2 border rounded text-black mb-4 bg-white w-half shadow-md shadow-gray-500"
            >
              <option value="asc">Amount Low to High</option>

              <option value="desc">Amount High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <table className="w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <thead>
          <tr className="bg-slate-800">
            <th className="py-2 px-4 border-b text-white text-center border">
              Title
            </th>
            <th className="py-2 px-4 border-b text-white text-center border">
              Amount
            </th>
            <th className="py-2 px-4 border-b text-white text-center border">
              Date
            </th>
            <th className="py-2 px-4 border-b text-white text-center border">
              Category
            </th>
            <th className="py-2 px-4 border-b text-white text-center border">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedExpenses.map((expense) => (
            <tr key={expense.id} className="hover:bg-slate-50 transition">
              <td className="py-2 px-4 border-b text-black text-center border">
                {expense.title}
              </td>
              <td className="py-2 px-4 border-b text-black text-center border">
                ₹{expense.amount}
              </td>
              <td className="py-2 px-4 border-b text-black text-center border">
                {expense.date.toLocaleDateString()}
              </td>
              <td className="py-2 px-4 border-b text-black text-center border">
                {expense.category}
              </td>
              <td className="py-2 px-4 border-b text-black text-center border">
                <button
                  className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 mr-2"
                  onClick={() => onEditExpense(expense)}
                >
                  Edit
                </button>
                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  onClick={() => onDeleteExpense(expense.id)}
                >
                  {" "}
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
