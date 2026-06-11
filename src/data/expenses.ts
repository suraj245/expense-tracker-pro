import { Expense } from "../types/expense";

export const expensesdata: Expense[] = [
    {
        id: "1",
        title: "Groceries",
        amount: 1500,
        date: new Date("2024-06-01"),
        category: "Food"
    },
    {
        id: "2",
        title: "Electricity Bill",
        amount: 3000,
        date: new Date("2024-06-05"),
        category: "Utilities"
    },
    {
        id: "3",
        title: "Movie Tickets",
        amount: 500,
        date: new Date("2024-06-10"),
        category: "Entertainment"
    }
];