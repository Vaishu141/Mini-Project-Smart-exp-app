import React from "react";

export default function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-lg font-semibold">Expenses</h2>
        <span className="text-sm text-gray-600">{expenses.length} item(s)</span>
      </div>
      <ul className="divide-y">
        {expenses.map((exp) => (
          <li key={exp.id} className="flex justify-between items-center py-2">
            <div className="min-w-0">
              <span className="font-medium">{exp.category}</span>
              <span className="text-gray-500"> — {exp.note || "No note"}</span>
              <span className="text-gray-400 ml-2">({exp.date})</span>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <span className="font-bold">${exp.amount.toFixed(2)}</span>
              <button
                onClick={() => deleteExpense(exp.id)}
                className="text-red-600 hover:underline"
                aria-label={"Delete " + exp.note}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
        {expenses.length === 0 && (
          <li className="py-4 text-center text-gray-500">No expenses yet. Add your first above.</li>
        )}
      </ul>
    </div>
  );
}
