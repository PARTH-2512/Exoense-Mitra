import React, { useContext } from 'react'
import { context } from '../context/MainContextApi.jsx'
import Expensecard from './expensecard.jsx'
const Listexp = ({ setEditingExpense }) => {
  const { allexpense, setAllExpense } = useContext(context);

  const handleEdit = (expense) => {
    console.log('handleEdit called in Listexp with', expense);
    if (setEditingExpense) setEditingExpense(expense);
  };

  const handleDelete = (id) => {
    const isConfirmed = window.confirm("Are you sure you want to delete this expense?");
    if (!isConfirmed) return;
    setAllExpense(prev => prev.filter(item => item.id !== id));
  };
  return (
    <>
      <table className='w-full border
       border-slate-400 table-auto mt-5'>
        <thead>
          <tr>
            <th className='border text-2xl'>Sr No.</th>
            <th className='border text-2xl'>Price</th>
            <th className='border text-2xl'>Description</th>
            <th className='border text-2xl'>Date</th>
            <th className='border text-2xl'>Time</th>
            <th className='border text-2xl'>Category</th>
            <th className='border text-2xl'>Type</th>
            <th className='border text-2xl'>Delete</th>
            <th className='border text-2xl'>Edit</th>
          </tr>
        </thead>
        <tbody>
          {allexpense && allexpense.length > 0 ? (
            allexpense.map((current, i) => (
              <Expensecard data={current} no={i + 1} key={current.id || i} onDelete={handleDelete}
               onEdit={handleEdit}/>
            ))
          ) : null} 
          
        </tbody>
      </table>
    </>
  )
}

export default Listexp
