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
    <form className="space-y-3 " onSubmit={onsubmithandler}>
      <div className="flex justify-end">
  <button
    type="button"
    onClick={toggle}
    className={`
      p-2 rounded-lg text-white transition-colors duration-150 hover:cursor-pointer
      ${ishide ? "bg-blue-500 hover:bg-blue-600" : "bg-red-500 hover:bg-red-600"}
    `}
  >
    {ishide ? "Add +" : "Close X"}
  </button>
</div>




      {!ishide && (
        <div className="space-y-3" >
          <div>
          <label htmlFor="price">Amount (₹)</label>
          <input type="number" required id="price" name="price" value={price} onChange={e => setPrice(e.target.value)} className="border-2 rounded-2xl p-2 w-full" />
          </div>
        <div>
            <label htmlFor="description">Description</label>
            <input type="text" id="description" name='description' value={description} onChange={e => setDescription(e.target.value)} required className="border-2 rounded-2xl p-2 w-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label htmlFor="date">Date</label>
            <input type="date" required id="date" name="date" value={date} onChange={e => setDate(e.target.value)} className="border-2 rounded-2xl p-2 w-full" />
        </div>

          <div>
            <label htmlFor="time">Time</label>
            <input type="time" id="time" name="time" value={time} onChange={e => setTime(e.target.value)} required 
            className="border-2 rounded-2xl p-2 w-full" />
          </div>
          <div>
              <label htmlFor="type">Type</label>
                <select
                  id="type"
                  name="type"
                  value={type}
                  onChange={(e) => { setType(e.target.value); setCategory(""); }}
                  className="border-2 rounded-2xl p-2 w-full"
                >
                    <option value="" disabled>Select category</option>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>

          <div>
            <label htmlFor="category">Category</label>
            <select id="category" name="category" required value={category} onChange={e => setCategory(e.target.value)} className="border-2 
            rounded-2xl p-2 w-full">
              <option value="" disabled>Select category</option>
              {(type === "expense" ? expenseCategories : incomeCategories).map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="bg-blue-500 text-white p-2 rounded-lg w-full">
        {editingExpense ? "Save Changes" : "Add Expense"}
        </button>
      </div>
      )}
    </form>
  );
}

export default AddExpense;
