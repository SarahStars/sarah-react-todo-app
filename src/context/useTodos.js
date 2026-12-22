import { createContext, useContext } from "react";

export const TodosContext = createContext(null);

export function useTodos() {
  return useContext(TodosContext);
}