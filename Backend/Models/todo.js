import mongoose from "mongoose";
const Schema = mongoose.Schema;

const todoSchema = new Schema({
  todo: String,
  isCompleted: { type: Boolean, default: false },
}, { timestamps: true});

const TodoModel = mongoose.models.project || mongoose.model("Todo", todoSchema);
export default TodoModel;
