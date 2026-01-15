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
    <div >
    <div className='grid grid-cols-2 gap-5 py-5'>
      <div className='border w-[96%] lg:w[80%] mx-auto py-5 p-3
      '><p className='font-bold text-3xl
       text-red-600'>Expense</p>
       <p className='font-black text-2xl
       text-red-600 text-end'>₹{calculateTotals("expense")}</p>
       
       </div>
      <div className='border w-[96%] lg:w[80%] mx-auto py-5 p-3'>
        <p className='font-bold text-3xl text-green-700'>Income</p>
        <p className='font-black text-2xl
       text-green-700 text-end'>₹{calculateTotals("income")}</p>
        </div>
    </div>
          <div className='border w-full py-5 p-3 text-center text-indigo-800'>
          <p className='font-bold text-3xl'>
          Total Balance : ₹{calculateTotals("income") - calculateTotals("expense")}
          </p>
        </div>
    </div>
    
  )
}

export default Allexp
