import { useState } from "react";
import { Container, Card, CardContent, Typography } from "@mui/material";
import Todo from "./components/Todo";
import AddTodo from "./components/AddTodo";
import Filters from "./components/Filters";
import { useTodos } from "./context/useTodos"; // NEW

function App() {
  // NEW: the todos come from the Context now
  const { todos } = useTodos();

  const [filter, setFilter] = useState("all");

  const visibleTodos = todos.filter((t) => {
    if (filter === "done") return t.isCompleted;
    if (filter === "notDone") return !t.isCompleted;
    return true;
  });

  // NEW: no props passed except the todo itself
  const todosList = visibleTodos.map((t) => {
    return <Todo key={t.id} todo={t} />;
  });

  return (
    <Container maxWidth="sm">
      <Card>
        <CardContent>
          <Typography variant="h3" align="center">
            مهامي
          </Typography>
          <Filters filter={filter} onFilterChange={setFilter} />
          {todosList}
          {/* NEW: no onAdd prop */}
          <AddTodo />
        </CardContent>
      </Card>
    </Container>
  );
}

export default App;