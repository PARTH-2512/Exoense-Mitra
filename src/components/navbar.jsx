import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div className='fixed top-0 left-0 w-full z-10'>
      <header className='bg-white text-gray-800 shadow-md border-b-4 border-blue-600'>
        <nav className='flex justify-between items-center max-w-7xl mx-auto px-6 py-4'>
          <h1 className="text-2xl font-bold text-blue-600">
            Expense Mitra
          </h1>
          <ul className='flex gap-8'>
            <li className='font-medium text-base text-gray-700 hover:text-blue-600 transition-colors duration-200 hover:cursor-pointer'>
              <Link to="/">Home</Link>
            </li>
            <li className='font-medium text-base text-gray-700 hover:text-blue-600 transition-colors duration-200 hover:cursor-pointer'>
              <Link to="/dashboard">Dashboard</Link>
            </li>
            <li className="font-medium text-base text-gray-700 hover:text-blue-600 transition-colors duration-200 hover:cursor-pointer">
              <Link to="/about">About</Link>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  )
}

export default Navbar
