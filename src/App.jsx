import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm.jsx";
import ExpenseList from "./components/ExpenseList.jsx";
import ExpenseFilter from "./components/ExpenseFilter.jsx";
import ExpenseChart from "./components/ExpenseChart.jsx";

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState({
    category: "All",
    sort: "recent",
    search: "",
  });

  // Load from localStorage
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(storedExpenses);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => setExpenses([expense, ...expenses]);
  const deleteExpense = (id) =>
    setExpenses(expenses.filter((e) => e.id !== id));

  const filteredExpenses = expenses
    .filter((exp) =>
      filter.category === "All" ? true : exp.category === filter.category
    )
    .filter((exp) =>
      filter.search
        ? exp.note.toLowerCase().includes(filter.search.toLowerCase()) ||
          exp.date.includes(filter.search) ||
          exp.amount.toString().includes(filter.search)
        : true
    )
    .sort((a, b) =>
      filter.sort === "recent"
        ? new Date(b.date) - new Date(a.date)
        : b.amount - a.amount
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">
        Smart Expense Tracker
      </h1>

      <div className="max-w-4xl mx-auto space-y-4">
        <ExpenseForm addExpense={addExpense} />
        <ExpenseFilter filter={filter} setFilter={setFilter} />
        <ExpenseChart expenses={filteredExpenses} />
        <ExpenseList
          expenses={filteredExpenses}
          deleteExpense={deleteExpense}
        />
      </div>
    </div>
  );
}
