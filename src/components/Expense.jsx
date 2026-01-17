import Addexp from './Addexp'
import Allexp from './Allexp'
import Listexp from './Listexp'

const Expense = ({ editingExpense, setEditingExpense }) => {
  return (
    <main className="min-h-screen bg-gray-50 pt-24 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Manage Expenses</h1>
          <p className="text-gray-600">Track your income and expenses efficiently</p>
        </div>
        <Addexp editingExpense={editingExpense} setEditingExpense={setEditingExpense} />
        <Allexp />
        <Listexp setEditingExpense={setEditingExpense} />
      </div>
    </main>
  )
}

export default Expense
