import { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useTodos } from "../context/useTodos"; // NEW

function Todo({ todo }) { // NEW: only the todo prop remains
  // NEW: the functions come from the Context
  const { toggleTodo, deleteTodo, editTodo } = useTodos();

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editedTodo, setEditedTodo] = useState({
    title: todo.title,
    details: todo.details,
  });

  function handleSave() {
    editTodo(todo.id, editedTodo.title, editedTodo.details); // NEW
    setShowEditDialog(false);
  }

  function handleCancel() {
    setEditedTodo({ title: todo.title, details: todo.details });
    setShowEditDialog(false);
  }

  return (
    <>
      <Dialog open={showDeleteDialog} onClose={() => setShowDeleteDialog(false)}>
        <DialogTitle>Delete task</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this task?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDeleteDialog(false)}>Cancel</Button>
          {/* NEW: deleteTodo instead of onDelete */}
          <Button color="error" onClick={() => deleteTodo(todo.id)}>
            Yes, delete
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={showEditDialog} onClose={handleCancel} fullWidth>
        <DialogTitle>Edit task</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            margin="dense"
            label="Title"
            value={editedTodo.title}
            onChange={(e) => setEditedTodo({ ...editedTodo, title: e.target.value })}
          />
          <TextField
            fullWidth
            margin="dense"
            label="Details"
            value={editedTodo.details}
            onChange={(e) => setEditedTodo({ ...editedTodo, details: e.target.value })}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>

      <Card sx={{ backgroundColor: "#283593", color: "white", marginTop: 2 }}>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <div>
              <Typography
                variant="h6"
                sx={{ textDecoration: todo.isCompleted ? "line-through" : "none" }}
              >
                {todo.title}
              </Typography>
              <Typography variant="body2">{todo.details}</Typography>
            </div>
            <Stack direction="row" spacing={1}>
              {/* NEW: toggleTodo instead of onToggle */}
              <IconButton
                color="inherit"
                onClick={() => toggleTodo(todo.id)}
                sx={{ backgroundColor: todo.isCompleted ? "#8bc34a" : "transparent" }}
              >
                <CheckIcon />
              </IconButton>
              <IconButton color="inherit" onClick={() => setShowEditDialog(true)}>
                <EditIcon />
              </IconButton>
              <IconButton color="inherit" onClick={() => setShowDeleteDialog(true)}>
                <DeleteIcon />
              </IconButton>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </>
  );
}

export default Todo;