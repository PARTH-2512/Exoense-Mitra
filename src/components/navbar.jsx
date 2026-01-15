import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='fixed top-0 left-0 w-full z-10'>
      <header className='bg-purple-700 text-white p-4'>
        <nav className='flex justify-between items-center'>
          <h1 className="text-3xl font-bold">
            Expense Tracker
          </h1>
          <ul className='flex space-x-3 gap-5'>
            <li className='font-bold text-xl hover:underline hover:cursor-pointer'>
              <Link to="/dashboard">Your DashBoard</Link>
            </li>
            <li className="font-bold text-xl hover:underline hover:cursor-pointer">
              <Link to="/">Home</Link>
            </li>
            <li className="font-bold text-xl hover:underline hover:cursor-pointer">
              <Link to="/about">About</Link>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  )
}

export default Navbar
