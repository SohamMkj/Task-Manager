import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";
import axios from "axios";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/todos").then((res) => setTodos(res.data));
  }, []);

  const toggleFinished = () => {
    setShowFinished(!showFinished);
  };

  const handleEdit = (id, text) => {
    setTodo(text);
    setEditId(id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/todos/${id}`);
    setTodos(todos.filter((item) => item._id !== id));
  };

  const handleAdd = async () => {
    if (!todo.trim()) return;

    if (editId) {
      const res = await axios.put(`http://localhost:5000/todos/${editId}`, {
        todo,
      });
      setTodos(todos.map((item) => (item._id === editId ? res.data : item)));
      setEditId(null);
    } else {
      const res = await axios.post("http://localhost:5000/todos", {
        todo,
        isCompleted: false,
      });
      setTodos([...todos, res.data]);
    }

    setTodo("");
  };

  const handleChange = (e) => {
    setTodo(e.target.value);
  };

  const handleCheckbox = async (id) => {
    const todoItem = todos.find((item) => item._id === id);
    const res = await axios.put(`http://localhost:5000/todos/${id}`, {
      ...todoItem,
      isCompleted: !todoItem.isCompleted,
    });
    setTodos(todos.map((item) => (item._id === id ? res.data : item)));
  };

  return (
    <>
      <Navbar />
      <div className=" mx-5 container md:mx-auto md:max-w-[70vw] my-5 rounded-xl p-5 text-muted bg-background min-h-[80vh]">
        <h1 className="font-bold text-center text-2xl">
          Task Manager - The only Task Manager You need
        </h1>
        <div className="addTodo my-5 flex flex-col gap-5">
          <h2 className="text-lg font-bold">
            {editId ? "Edit Todo:" : "Add a Todo:"}
          </h2>
          <input
            onChange={handleChange}
            value={todo}
            type="text"
            className="w-full border-1 border-border bg-white rounded-lg px-5 py-1"
          />
          <button
            onClick={handleAdd}
            disabled={todo.length <= 3}
            className="bg-violet-800 disabled:bg-violet-600 hover:bg-violet-950 p-2 text-sm font-bold text-white rounded-md"
          >
            {editId ? "Update" : "Save"}
          </button>
        </div>
        <input
          onChange={toggleFinished}
          type="checkbox"
          checked={showFinished}
          className="my-5"
        />
        Show Finished Tasks
        <h2 className="text-lg font-bold">Your Tasks:-</h2>
        <div className="todos text-muted md:text-nowrap text-wrap">
          {todos.length === 0 && <div className="m-5">No Todos to display</div>}
          {todos.map((item) => {
            return (
              (showFinished || !item.isCompleted) && (
                <div
                  key={item._id}
                  className="todo my-3 flex md:w-1/2 justify-between w-full"
                >
                  <div className="flex gap-5">
                    <input
                      onChange={() => handleCheckbox(item._id)}
                      type="checkbox"
                      checked={item.isCompleted}
                    />
                    <div className={item.isCompleted ? "line-through" : ""}>
                      {item.todo}
                    </div>
                  </div>
                  <div className="buttons flex h-full">
                    <button
                      onClick={() => handleEdit(item._id, item.todo)}
                      className="bg-violet-700 hover:bg-violet-950 p-2 text-sm font-bold text-white rounded-md mx-1"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-violet-700 hover:bg-violet-950 p-2 text-sm font-bold text-white rounded-md mx-1"
                    >
                      <MdDeleteForever />
                    </button>
                  </div>
                </div>
              )
            );
          })}
        </div>
      </div>
    </>
  );
}

export default App;
