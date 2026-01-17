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
    <div className='space-y-4'>
      <div>
        <h2 className='text-2xl font-bold text-gray-900 mb-4'>Transaction History</h2>
      </div>
      <div className='bg-white rounded-xl shadow-lg overflow-hidden'>
        <div className='overflow-x-auto'>
          <table className='w-full'>
            <thead>
              <tr className='bg-gray-100 border-b border-gray-200'>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Sr No.</th>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Amount</th>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Description</th>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Date</th>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Time</th>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Category</th>
                <th className='px-6 py-3 text-left text-sm font-semibold text-gray-700'>Type</th>
                <th className='px-6 py-3 text-center text-sm font-semibold text-gray-700'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {allexpense && allexpense.length > 0 ? (
                allexpense.map((current, i) => (
                  <Expensecard data={current} no={i + 1} key={current.id || i} onDelete={handleDelete} onEdit={handleEdit}/>
                ))
              ) : (
                <tr>
                  <td colSpan='8' className='px-6 py-8 text-center text-gray-500'>No transactions yet. Add one to get started!</td>
                </tr>
              )} 
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Listexp
