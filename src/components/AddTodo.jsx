import { useState } from "react";
import { Button, Stack, TextField } from "@mui/material";
import { useTodos } from "../context/useTodos"; // NEW

function AddTodo() {
  // NEW: no props
  const { addTodo } = useTodos(); // NEW
  const [title, setTitle] = useState("");

  function handleClick() {
    if (title.trim() === "") return;
    addTodo(title); // NEW: addTodo instead of onAdd
    setTitle("");
  }

  return (
    <Stack direction="row" spacing={1} marginTop={3}>
      <TextField
        fullWidth
        label="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Button variant="contained" onClick={handleClick}>
        Add
      </Button>
    </Stack>
  );
}

export default AddTodo;
