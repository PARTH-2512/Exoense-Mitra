import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import About from './components/About.jsx'
import Expense from './components/Expense.jsx'
import Allexp from './components/Allexp.jsx'
import Dashboard from './components/Dashboard.jsx'
import { useEffect } from "react";




function App() {
  const [editingExpense, setEditingExpense] = useState(null)
  const [expenses, setExpenses] = useState([]);
  


  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Expense  
        editingExpense={editingExpense}
        setEditingExpense={setEditingExpense}/>} />   {/* main page */}
        <Route
          path="/expense"
          element={
            <Expense
              editingExpense={editingExpense}
              setEditingExpense={setEditingExpense}
            />
          }
        />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </>
  )
}

export default App
