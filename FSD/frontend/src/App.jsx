// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App

import { useState, useEffect } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {

  const [expenses, setExpenses] = useState([]);
  const [editData, setEditData] = useState(null);

  const API = "http://localhost:5000/api/expenses";

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    const res = await axios.get(API);
    setExpenses(res.data);
  };

  const addExpense = async (expense) => {
    await axios.post(API, expense);
    fetchExpenses();
  };

  const deleteExpense = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchExpenses();
  };

  const updateExpense = async (expense) => {
    await axios.put(`${API}/${expense._id}`, expense);
    setEditData(null);
    fetchExpenses();
  };

  return (
    <div className="container">
      {/* <h1>Expense Tracker</h1> */}
      <h1 className="main-heading">Expense Tracker</h1>

      <ExpenseForm
        addExpense={addExpense}
        editData={editData}
        updateExpense={updateExpense}
      />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
        setEditData={setEditData}
      />
    </div>
  );
}

export default App;