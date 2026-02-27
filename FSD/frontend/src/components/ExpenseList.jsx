// function ExpenseList({ expenses, deleteExpense, setEditData }) {

//     return (
//       <table>
//         <thead>
//           <tr>
//             <th>Title</th>
//             <th>Amount</th>
//             <th>Category</th>
//             <th>Date</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
  
//         <tbody>
//           {expenses.map((exp) => (
//             <tr key={exp._id}>
//               <td>{exp.title}</td>
//               <td>₹ {exp.amount}</td>
//               <td>{exp.category}</td>
//               <td>{new Date(exp.date).toLocaleDateString()}</td>
//               <td>
//                 <button
//                   className="edit-btn"
//                   onClick={() => setEditData(exp)}
//                 >
//                   Edit
//                 </button>
//                 <button
//                   className="delete-btn"
//                   onClick={() => deleteExpense(exp._id)}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     );
//   }
  
//   export default ExpenseList;

import React from "react";

function ExpenseList({ expenses, deleteExpense, setEditData }) {
  return (
    <div className="expense-list-container">
      <table className="expense-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                No expenses found
              </td>
            </tr>
          ) : (
            expenses.map((exp) => (
              <tr key={exp._id}>
                <td>{exp.title}</td>
                <td>₹ {exp.amount}</td>
                <td>{exp.category}</td>
                <td>{new Date(exp.date).toLocaleDateString()}</td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => setEditData(exp)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteExpense(exp._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ExpenseList;