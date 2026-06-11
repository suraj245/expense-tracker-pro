import React from "react";
import { useState, useEffect } from "react";
import { Expense } from "../types/expense";

type ExpenseFormProps = {
  expenses: Expense[];
  editingExpense: Expense | null;
  onAddExpense: (expense: Expense) => void;
  onUpdateExpense: (expense: Expense) => void;
};

export default function ExpenseForm({
  onAddExpense,
  onUpdateExpense,
  editingExpense,
}: ExpenseFormProps) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");

  // Do not create impure values during render. Build the expense inside submit handler.

  useEffect(() => {
    if (editingExpense) {
      setTitle(editingExpense.title);
      setAmount(editingExpense.amount.toString());
      setDate(editingExpense.date.toISOString().split("T")[0]);
      setCategory(editingExpense.category);
    }
  }, [editingExpense]);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title || !amount || !date || !category) {
      alert("Please fill in all fields");
      return;
    }

    if (editingExpense) {
      const updatedExpense: Expense = {
        id: editingExpense ? editingExpense.id : Date.now().toString(),
        title,
        amount: Number(amount),
        date: new Date(date),
        category,
      };
      onUpdateExpense(updatedExpense);
      setTitle("");
      setAmount("");
      setDate("");
      setCategory("");
    } else {
      const newExpense: Expense = {
        id: Date.now().toString(),
        title,
        amount: Number(amount),
        date: new Date(date),
        category,
      };
      onAddExpense(newExpense);
       setTitle("");
      setAmount("");
      setDate("");
      setCategory("");
    }

    console.log(
      { Title: title, Amount: amount, Date: date, Category: category },
      onAddExpense,
      onUpdateExpense,
      "form submitted",
    );
  };

  return (
    <div
      className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 mb-8"
    >
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Add New Expense</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Title</label>
          <input
            type="text"
            className="w-full p-3 border border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter expense title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Amount</label>
          <input
            type="number"
            className="w-full p-3 border border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Date</label>
          <input
            type="date"
            className="w-full p-3 border border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Select date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Category</label>
          <select
            className="w-full p-3 border border-slate-300 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Utilities">Utilities</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-blue-500 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition"
        >
          {editingExpense ? "Update Expense" : "Add Expense"}
        </button>
      </form>
    </div>
  );
}
