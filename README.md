
# Smart Expense Tracker (React + Vite + Tailwind + Recharts)

A simple expense tracker where you can add, view, delete, search and sort expenses. Data persists in **localStorage**. Category-wise spending is visualized with a **Pie chart** (Recharts).

## ✨ Features
- Add expense: amount, category, date, note
- View + delete entries
- Filter by category
- Search by note/date/amount
- Sort by most recent or highest amount
- Category-wise Pie chart
- Data saved in localStorage
- TailwindCSS styling

## 🚀 Run Locally

> Requires Node.js 18+ and npm.

```bash
# 1) Install dependencies
npm install

# 2) Start dev server
npm run dev
```
Open the URL printed in your terminal (e.g. http://localhost:5173/).

## 📁 Project Structure
```
smart-expense-tracker/
  ├─ index.html
  ├─ package.json
  ├─ postcss.config.js
  ├─ tailwind.config.js
  ├─ vite.config.js
  └─ src/
     ├─ main.jsx
     ├─ index.css
     ├─ App.jsx
     └─ components/
        ├─ ExpenseForm.jsx
        ├─ ExpenseList.jsx
        ├─ ExpenseFilter.jsx
        └─ ExpenseChart.jsx
```

## 🛠 Notes (Windows users)
- Run commands **inside the folder**: `cd smart-expense-tracker`
- If `npm run dev` fails, ensure you ran `npm install` first.
- If port is busy, stop other dev servers or change the port: `vite --port 5174`.

Enjoy!
