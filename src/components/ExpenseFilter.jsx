import React from "react";

export default function ExpenseFilter({ filter, setFilter }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-md flex gap-4 flex-wrap">
      <select
        value={filter.category}
        onChange={(e) => setFilter({ ...filter, category: e.target.value })}
        className="border p-2 rounded-md"
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Bills">Bills</option>
        <option value="Others">Others</option>
      </select>

      <select
        value={filter.sort}
        onChange={(e) => setFilter({ ...filter, sort: e.target.value })}
        className="border p-2 rounded-md"
      >
        <option value="recent">Most Recent</option>
        <option value="amount">Highest Amount</option>
      </select>

      <input
        type="text"
        placeholder="Search by note, date (YYYY-MM-DD), or amount"
        value={filter.search || ""}
        onChange={(e) => setFilter({ ...filter, search: e.target.value })}
        className="border p-2 rounded-md flex-1 min-w-[240px]"
      />
    </div>
  );
}
