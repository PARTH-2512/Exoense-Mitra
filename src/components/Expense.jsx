import Addexp from './Addexp'
import Allexp from './Allexp'
import Listexp from './Listexp'

const Expense = ({ editingExpense, setEditingExpense }) => {
  return (
    <main className="w-[80%] mx-auto py-7 pt-20">
      <Addexp editingExpense={editingExpense} setEditingExpense={setEditingExpense} />
      <Allexp />
      <Listexp setEditingExpense={setEditingExpense} />
    </main>
  )
}

export default Expense
