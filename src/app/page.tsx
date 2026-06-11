"use client";

import { useState, useEffect } from "react";
import Header from "../components/Header";
import Dashboard from "../components/DashboardCards";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";
import { Expense } from "../types/expense";
import { expensesdata } from "../data/expenses";

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>(expensesdata);

  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);

  // Load from localStorage
  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      const parsedExpenses = JSON.parse(savedExpenses);

      const formattedExpenses = parsedExpenses.map((expense: Expense) => ({
        ...expense,
        date: new Date(expense.date),
      }));

      setExpenses(formattedExpenses);
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const handleAddExpense = (expense: Expense) => {
    setExpenses([...expenses, expense]);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    const updatedExpenses = expenses.map((expense) => {
      if (expense.id === updatedExpense.id) {
        return updatedExpense;
      }

      return expense;
    });

    setExpenses(updatedExpenses);

    setEditingExpense(null);
  };

  const handleDeleteExpense = (id: string) => {
    const confirmDelete = window.confirm("Delete this expense?");

    if (!confirmDelete) return;

    setExpenses(expenses.filter((expense) => expense.id !== id));
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  const highestExpense =
    expenses.length > 0
      ? Math.max(...expenses.map((expense) => expense.amount))
      : 0;

  const lowestExpense =
    expenses.length > 0
      ? Math.min(...expenses.map((expense) => expense.amount))
      : 0;

  const totalTransactions = expenses.length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Header />

        <div className="text-center mb-10 mt-6">
          <h1 className="text-5xl font-extrabold text-slate-800">
            Expense Tracker Pro
          </h1>

          <p className="mt-3 text-slate-600 text-lg">
            Track expenses, manage budgets and monitor spending.
          </p>
        </div>

        <div className="mb-10">
          <ExpenseForm
            expenses={expenses}
            onAddExpense={handleAddExpense}
            editingExpense={editingExpense}
            onUpdateExpense={handleUpdateExpense}
          />

          <Dashboard
            totalExpenses={totalExpenses}
            highestExpense={highestExpense}
            lowestExpense={lowestExpense}
            totalTransactions={totalTransactions}
          />
        </div>

        <ExpenseTable
          expenses={expenses}
          onEditExpense={handleEditExpense}
          onDeleteExpense={handleDeleteExpense}
        />
      </div>
      <footer className="mt-12 border-t border-slate-300 py-6 text-center text-slate-500 text-sm">
        Built with Next.js, React, TypeScript & Tailwind CSS
        <div className="mt-2">Expense Tracker Pro © 2026</div>
      </footer>
    </main>
  );
}
