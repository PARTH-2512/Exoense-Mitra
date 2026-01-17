import { useContext, useState, useEffect } from "react";
import { context } from "../context/MainContextApi";


function AddExpense({ editingExpense, setEditingExpense }) {
  const [ishide, setIsHide] = useState(true);
  const { allexpense, setAllExpense } = useContext(context);
  const toggle = () => setIsHide(prev => !prev);
  const expenseCategories =
   ["Food", "Travel", "Rent", "Shopping", "Health", "Other"];
  const incomeCategories = 
  ["Salary", "Freelance", "Business", "Gift", "Investment", "Other"];
  const [type, setType] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [category, setCategory] = useState("");
  
  useEffect(() => {
  if(!ishide) {
  const now = new Date();
  const today = now.toISOString().split('T')[0];
  const currentTime = now.toTimeString().slice(0, 5);

  setDate(today);
  setTime(currentTime);
}
}, [ishide]);


  useEffect(() => {
    if (editingExpense) {
      setIsHide(false);
      setPrice(editingExpense.price || "");
      setDescription(editingExpense.description || "");
      setDate(editingExpense.date || "");
      setTime(editingExpense.time || "");
      setType(editingExpense.type || "");
      setCategory(editingExpense.category || "");
    }
  }, [editingExpense]);

  const onsubmithandler = (e) => {
    e.preventDefault();
    try {
      const priceNum = Number(price);
      if (priceNum <= 0 || !priceNum || !type || !description || !date || !time || !category) {
        alert("Please fill in all required fields.");
        return;
      }

      const expense = {
        id: editingExpense ? editingExpense.id : Date.now(),
        price: priceNum,
        description: description.trim(),
        date,
        time,
        type,
        category,
      };

      if (editingExpense) {
        setAllExpense(prev => prev.map(ei => ei.id === expense.id ? expense : ei));
        alert("Expense updated successfully!");
        if (setEditingExpense) setEditingExpense(null);
      } else {
        setAllExpense([...allexpense, expense]);
        alert("Expense added successfully!");
      }

      setIsHide(true);
      setPrice("");
      setDescription("");
      setDate("");
      setTime("");
      setType("");
      setCategory("");
    } catch (error) {
      console.log("Error in AddExpense form submission:", error);
    }
  };





  return (
    <form className="space-y-4" onSubmit={onsubmithandler}>
      <div className="flex justify-end">
        <button
          type="button"
          onClick={toggle}
          className={`
            px-6 py-2.5 rounded-lg font-medium transition-colors duration-200 hover:cursor-pointer
            ${ishide ? "bg-blue-600 text-white hover:bg-blue-700" : "bg-gray-400 text-white hover:bg-gray-500"}
          `}
        >
          {ishide ? "+ Add Expense" : "Cancel"}
        </button>
      </div>

      {!ishide && (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Add New Entry</h2>
          
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">Amount (₹) *</label>
            <input type="number" required id="price" name="price" value={price} onChange={e => setPrice(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
            <input type="text" id="description" name='description' value={description} onChange={e => setDescription(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">Type *</label>
              <select
                id="type"
                name="type"
                value={type}
                onChange={(e) => { setType(e.target.value); setCategory(""); }}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
              >
                <option value="" disabled>Select type</option>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
              <select id="category" name="category" required value={category} onChange={e => setCategory(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent">
                <option value="" disabled>Select category</option>
                {(type === "expense" ? expenseCategories : incomeCategories).map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
              <input type="date" required id="date" name="date" value={date} onChange={e => setDate(e.target.value)} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
            </div>

            <div>
              <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">Time *</label>
              <input type="time" id="time" name="time" value={time} onChange={e => setTime(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" />
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 transition-colors duration-200">
            {editingExpense ? "Save Changes" : "Add Entry"}
          </button>
        </div>
      )}
    </form>
  );
}

export default AddExpense;
