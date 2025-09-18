import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/Mongo.js";
import TodoModel from "./Models/todo.js";

dotenv.config();
const app = express();
const port = process.env.PORT || 5000;
connectDB();

app.use(cors());
app.use(express.json());


app.get("/todos", async (req, res) => {
  const todos = await TodoModel.find();
  res.json(todos);
});

app.post("/todos", async (req, res) => {
  const newTodo = new TodoModel(req.body);
  await newTodo.save();
  res.json(newTodo);
});

app.put("/todos/:id", async (req, res) => {
  const updated = await TodoModel.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

app.delete("/todos/:id", async (req, res) => {
  await TodoModel.findByIdAndDelete(req.params.id);
  res.json({ message: "Todo deleted" });
});

app.listen(port, () => console.log(`Server running on port ${port}`));
