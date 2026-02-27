// import { useState, useEffect } from "react";

// function ExpenseForm({ addExpense, editData, updateExpense }) {

//   const [expense, setExpense] = useState({
//     title: "",
//     amount: "",
//     category: "Food",
//     date: ""
//   });

//   useEffect(() => {
//     if (editData) {
//       setExpense(editData);
//     }
//   }, [editData]);

//   const handleChange = (e) => {
//     setExpense({ ...expense, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (editData) {
//       updateExpense(expense);
//     } else {
//       addExpense(expense);
//     }

//     setExpense({
//       title: "",
//       amount: "",
//       category: "Food",
//       date: ""
//     });
//   };

//   return (
//     <div className="form-card">
//       <form onSubmit={handleSubmit}>

//         <div className="form-group">
//           <label>Title</label>
//           <input
//             type="text"
//             name="title"
//             value={expense.title}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label>Amount</label>
//           <input
//             type="number"
//             name="amount"
//             value={expense.amount}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label>Category</label>
//           <select
//             name="category"
//             value={expense.category}
//             onChange={handleChange}
//           >
//             <option>Food</option>
//             <option>Travel</option>
//             <option>Bills</option>
//             <option>Shopping</option>
//             <option>Other</option>
//           </select>
//         </div>

//         <div className="form-group">
//           <label>Date</label>
//           <input
//             type="date"
//             name="date"
//             value={expense.date}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <button type="submit" className="add-btn">
//           {editData ? "Update Expense" : "Add Expense"}
//         </button>

//       </form>
//     </div>
//   );
// }

// export default ExpenseForm;

import { useState, useEffect } from "react";

function ExpenseForm({ addExpense, editData, updateExpense }) {

  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
    date: ""
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editData) {
      setExpense(editData);
    }
  }, [editData]);

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value });

    // Remove error when user starts typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    if (!expense.title.trim()) newErrors.title = true;
    if (!expense.amount) newErrors.amount = true;
    if (!expense.date) newErrors.date = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (editData) {
      updateExpense(expense);
    } else {
      addExpense(expense);
    }

    setExpense({
      title: "",
      amount: "",
      category: "Food",
      date: ""
    });

    setErrors({});
  };

  return (
    <div className="form-card">
      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={expense.title}
            onChange={handleChange}
            className={errors.title ? "error-border" : ""}
          />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
            className={errors.amount ? "error-border" : ""}
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          {/* <select
            name="category"
            value={expense.category}
            onChange={handleChange}
          >
            <option>  </option>
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select> */}
          <select
            name="category"
            value={expense.category}
            onChange={handleChange}
          >
            <option value="">-- Select Category --</option>
            <option value="Food">Food</option>
            <option value="Travel">Travel</option>
            <option value="Bills">Bills</option>
            <option value="Shopping">Shopping</option>
            <option value="Other">Other</option>
        </select>
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={expense.date}
            onChange={handleChange}
            className={errors.date ? "error-border" : ""}
          />
        </div>

        <button type="submit" className="add-btn">
          {editData ? "Update Expense" : "Add Expense"}
        </button>

      </form>
    </div>
  );
}

export default ExpenseForm;