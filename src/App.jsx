import { useEffect } from "react";
import { TableProvider, useTable } from "./context/TableContext";
import EditableTable from "./components/EditableTable";
import "./App.css";

function AppContent() {
  const { unsavedChanges } = useTable();

  useEffect(() => {
    const handler = (e) => {
      if (unsavedChanges) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handler);

    return () => {
      window.removeEventListener("beforeunload", handler);
    };
  }, [unsavedChanges]);

  return (
    <div className="container">
      <h1>Advanced Editable Data Table</h1>
      <EditableTable />
    </div>
  );
}

export default function App() {
  return (
    <TableProvider>
      <AppContent />
    </TableProvider>
  );
}