import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Typography,
  Paper,
} from "@mui/material";
import { Delete } from "@mui/icons-material";

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (task.trim() === "") return;
    setTodos([...todos, task]);
    setTask("");
  };

  const handleDelete = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 6,
        p: 3,
        backgroundColor: "#f5f5f5",
        borderRadius: 2,
        boxShadow: 3,
      }}>
      <Typography variant="h4" align="center" gutterBottom>
        📝 Todo App
      </Typography>

      <Paper
        sx={{
          display: "flex",
          gap: 1,
          p: 2,
          mb: 2,
          backgroundColor: "#fff",
        }}>
        <TextField
          label="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          fullWidth
          size="small"
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleAdd}
          sx={{ px: 3 }}>
          Add
        </Button>
      </Paper>

      {todos.length === 0 ? (
        <Typography align="center" color="text.secondary">
          No tasks added yet.
        </Typography>
      ) : (
        <List>
          {todos.map((todo, index) => (
            <ListItem
              key={index}
              secondaryAction={
                <IconButton
                  edge="end"
                  color="error"
                  onClick={() => handleDelete(index)}>
                  <Delete />
                </IconButton>
              }
              sx={{
                mb: 1,
                backgroundColor: "#fff",
                borderRadius: 1,
                boxShadow: 1,
              }}>
              <ListItemText primary={todo} />
            </ListItem>
          ))}
        </List>
      )}
    </Container>
  );
};

export default App;
