import { createContext, useState } from "react";

export const context = createContext();

const MainContextApi = ({ children }) => {
  const [allexpense, setAllExpense] = useState([]);

  return (
    <context.Provider value={{ allexpense, setAllExpense }}>
      {children}
    </context.Provider>
  );
};

export default MainContextApi;
