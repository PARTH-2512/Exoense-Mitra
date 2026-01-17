import React from 'react'
import { useContext } from 'react'
import { context } from '../context/MainContextApi.jsx'
const Allexp = () => {
  const {allexpense} = useContext(context);
  const calculateTotals = (type) => {
    const total=allexpense.filter((current,i)=>current.type===type).map((current)=>current.price).reduce((preconnect,current)=>preconnect+current,0);
  return total;
  }
  
  return (
    <div className='space-y-4 mb-8'>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 '>
        <div className='bg-white rounded-xl shadow-md  
        p-6 border-l-4 border-red-500'>
          <div className="flex items-center justify-between mb-2">
          <p className='text-sm font-medium text-gray-600 mb-2'>Total Expense</p>
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          </div>
          <p className='text-3xl font-bold text-red-600'>₹{calculateTotals("expense")}</p>
        </div>
        <div className='bg-white rounded-xl shadow-md p-6 border-l-4 border-green-500'>
          <div className="flex items-center justify-between mb-2">
          <p className='text-sm font-medium text-gray-600 mb-2'>Total Income</p>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <p className='text-3xl font-bold text-green-600'>₹{calculateTotals("income")}</p>
        </div>
        <div className='bg-blue-50 rounded-xl shadow-md p-6 border-l-4 border-blue-600'>
          <p className='text-sm font-medium text-gray-600 mb-2'>Balance</p>
          <p className={`text-3xl font-bold ${calculateTotals("income") - calculateTotals("expense") >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ₹{calculateTotals("income") - calculateTotals("expense")}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Allexp
