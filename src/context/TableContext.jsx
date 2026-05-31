import { createContext, useContext, useState } from "react";
import { generateData } from "../data/generateData";

const TableContext = createContext();

export const TableProvider = ({ children }) => {
  const [data, setData] = useState(generateData());

  const [unsavedChanges, setUnsavedChanges] = useState(false);

  const updateRow = (rowId, updatedRow) => {
    setData((prev) =>
      prev.map((row) => (row.id === rowId ? updatedRow : row))
    );
    setUnsavedChanges(true);
  };

  return (
    <TableContext.Provider
      value={{
        data,
        setData,
        updateRow,
        unsavedChanges,
        setUnsavedChanges,
      }}
    >
      {children}
    </TableContext.Provider>
  );
};

export const useTable = () => useContext(TableContext);