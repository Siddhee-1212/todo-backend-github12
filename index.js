import express from "express";

const app = express();
app.use(express.json());

const TODO_ITEMS = [
  {
    id: 1,
    todoItem: "Learn Node.js",
    priority: "High",
    emoji: "📚",
    isDone: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    todoItem: "Build a REST API",
    priority: "Medium",
    emoji: "🛠️",
    isDone: false,
    createdAt: new Date().toISOString(),
  },
];

app.get("/todos", (req, res) => {
  res.json({
    success: true,
    data: TODO_ITEMS,
    message: "TODO items fetched successfully",
  });
});

app.post("/todos", (req, res) => {
  const { todoItem, priority, emoji } = req.body;

  if (!todoItem) {
    return res.status(400).json({ success: false, message: "todoItem is required" });
  }

  const nextId = TODO_ITEMS.length ? TODO_ITEMS[TODO_ITEMS.length - 1].id + 1 : 1;

  const todoObj = {
    id: nextId,
    todoItem,
    priority: priority || "Low",
    emoji: emoji || "",
    isDone: false,
    createdAt: new Date().toISOString(),
  };

  TODO_ITEMS.push(todoObj);

  res.json({
    success: true,
    data: todoObj,
    message: "TODO item added successfully",
  });
});

app.get("/todos/search", (req, res) => {
  const { item = "", priority } = req.query;

  const filteredItems = TODO_ITEMS.filter((itemObj) => {
    const matchesText = item ? itemObj.todoItem.toLowerCase().includes(item.toLowerCase()) : true;
    const matchesPriority = priority ? itemObj.priority.toLowerCase() === priority.toLowerCase() : true;
    return matchesText && matchesPriority;
  });

  res.json({
    success: true,
    data: filteredItems,
    message: "TODO items fetched successfully",
  });
});

app.get("/todos/:id", (req, res) => {
  const { id } = req.params;

  const todoItem = TODO_ITEMS.find((item) => item.id == id);

  if (todoItem) {
    res.json({
      success: true,
      data: todoItem,
      message: "TODO item fetched successfully",
    });
  } else {
    res.status(404).json({
      success: false,
      message: "TODO item not found",
    });
  }
});

app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;

  const index = TODO_ITEMS.findIndex((item) => item.id == id);

  if (index === -1) {
    res.status(404).json({
      success: false,
      message: "To do item not found",
    });
  } else {
    TODO_ITEMS.splice(index, 1);
    res.json({
      success: true,
      message: "To do item deleted successfully",
    });
  }
});

app.patch("/todos/:id/status", (req, res) => {
  const { id } = req.params;

  const index = TODO_ITEMS.findIndex((item) => item.id == id);

  const { isDone } = req.body;

  if (index == -1) {
    res.json({
      success: false,
      message: "To do item not found",
    });

  } else {

  TODO_ITEMS[index].isDone = isDone;

  res.json({
    success: true,
    data: TODO_ITEMS[index],
    message: "To do item status updated successfully",
  });
}
});

app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const index = TODO_ITEMS.findIndex((item) => item.id == id);

  if (index == -1) {
    return res.json({
      success: false,
      message: "To do item not found",
    });
  }
  // include isDone in destructuring to avoid ReferenceError
  const { todoItem, priority, emoji, isDone } = req.body;

  const existing = TODO_ITEMS[index];

  const newObj = {
    id: existing.id,
    todoItem: todoItem ?? existing.todoItem,
    priority: priority ?? existing.priority,
    emoji: emoji ?? existing.emoji,
    // preserve boolean if provided, otherwise keep existing value
    isDone: typeof isDone === "boolean" ? isDone : existing.isDone,
    createdAt: existing.createdAt,
  };

  TODO_ITEMS[index] = newObj;

  res.json({
    success: true,
    data: newObj,
    message: "To do item updated successfully",
  });
});



app.listen(3000, () => {
  console.log("Server is running on port 3000");
});



