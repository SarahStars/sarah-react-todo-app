import { useState, useEffect } from "react";
import { Snackbar, Alert } from "@mui/material";
import { TodosContext } from "./useTodos";

export function TodosProvider({ children }) {
  // NEW: useState now takes a function that reads from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      return JSON.parse(saved);
    }
    return [
      {
        id: 1,
        title: "Read 3 books",
        details: "Finish before month end",
        isCompleted: false,
      },
      { id: 2, title: "Finish React course", details: "", isCompleted: false },
      {
        id: 3,
        title: "Learn async and await",
        details: "",
        isCompleted: false,
      },
    ];
  });

  const [alertState, setAlertState] = useState({ open: false, message: "" });

  // NEW: save the todos every time they change (replaces the console.log effect)
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function showAlert(message) {
    setAlertState({ open: true, message: message });
  }

  function addTodo(title) {
    const newTodo = {
      id: Date.now(),
      title: title,
      details: "",
      isCompleted: false,
    };
    setTodos([...todos, newTodo]);
    showAlert("تمت الإضافة بنجاح");
  }

  function toggleTodo(id) {
    const updated = todos.map((t) => {
      if (t.id === id) {
        return { ...t, isCompleted: !t.isCompleted };
      }
      return t;
    });
    setTodos(updated);
    showAlert("تم التعديل بنجاح");
  }

  function deleteTodo(id) {
    const updated = todos.filter((t) => t.id !== id);
    setTodos(updated);
    showAlert("تم الحذف بنجاح");
  }

  function editTodo(id, title, details) {
    const updated = todos.map((t) => {
      if (t.id === id) {
        return { ...t, title: title, details: details };
      }
      return t;
    });
    setTodos(updated);
    showAlert("تم التعديل بنجاح");
  }

  return (
    <TodosContext.Provider
      value={{ todos, addTodo, toggleTodo, deleteTodo, editTodo }}
    >
      <Snackbar
        open={alertState.open}
        autoHideDuration={2000}
        onClose={() => setAlertState({ ...alertState, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled">
          {alertState.message}
        </Alert>
      </Snackbar>
      {children}
    </TodosContext.Provider>
  );
}
