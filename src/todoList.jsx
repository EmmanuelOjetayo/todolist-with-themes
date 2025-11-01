import { useEffect, useState } from "react";

function TodoList() {
  // ==== STATES ====
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ input: "", date: "" });
  const [popupMessage, setPopupMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  // ==== LOAD SAVED TASKS ON FIRST RENDER ====
  useEffect(() => {
    const storedTasks = localStorage.getItem("todoTasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
  }, []);

  // ==== SAVE TASKS TO LOCAL STORAGE WHENEVER THEY CHANGE ====
  useEffect(() => {
    localStorage.setItem("todoTasks", JSON.stringify(tasks));
  }, [tasks]);

  // ==== INPUT HANDLERS ====
  const handleInputChange = (e) =>
    setNewTask((prev) => ({ ...prev, input: e.target.value }));

  const handleDateChange = (e) =>
    setNewTask((prev) => ({ ...prev, date: e.target.value }));

  // ==== ADD NEW TASK ====
  function handleAdd() {
    if (newTask.input.trim() === "" || newTask.date === "") {
      alert("Please fill in both the task and date!");
      return;
    }

    const newTodo = {
      input: newTask.input.trim(),
      date: newTask.date,
      completed: false,
    };

    setTasks((prev) => [...prev, newTodo]);
    setNewTask({ input: "", date: "" });
    triggerPopup("Task Added ✅");
  }

  // ==== DELETE TASK ====
  function handleDelete(index) {
    const filteredTasks = tasks.filter((_, i) => i !== index);
    setTasks(filteredTasks);
    triggerPopup("Task Deleted 🗑️");
  }

  // ==== MARK TASK AS COMPLETED ====
  function handleComplete(index) {
    const updatedTasks = tasks.map((task, i) =>
      i === index ? { ...task, completed: true } : task
    );
    setTasks(updatedTasks);
    triggerPopup("Task Completed 🎯");
  }

  // ==== TRIGGER POPUP MESSAGE ====
  function triggerPopup(message) {
    setPopupMessage(message);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  }

  // ==== POPUP STYLE ====
  const popupStyle = {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "15px 25px",
    backgroundColor:
      popupMessage.includes("Deleted") ? "#d63031" :
      popupMessage.includes("Completed") ? "#27ae60" :
      "#2980b9",
    color: "#fff",
    borderRadius: "8px",
    fontWeight: "bold",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.3)",
    opacity: showPopup ? 1 : 0,
    pointerEvents: "none",
    transition: "opacity 0.3s ease-in-out",
    zIndex: 1000,
  };

  // ==== CLEAR ALL TASKS ====
  function clearAll() {
    if (tasks.length === 0) {
      alert("No tasks to clear!");
      return;
    }
    if (window.confirm("Are you sure you want to clear all tasks?")) {
      setTasks([]);
      localStorage.removeItem("todoTasks");
      triggerPopup("All Tasks Cleared 🧹");
    }
  }

  // ==== RENDER TASKS ====
  const listItems = tasks.map((todo, index) => (
    <li key={index}>
      <span>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => handleComplete(index)}
          disabled={todo.completed}
        />
      </span>
      <span style={{ textDecoration: todo.completed ? "line-through" : "none" }}>
        {todo.input}
      </span>
      <span>{todo.date}</span>
      <button id="delete-btn" onClick={() => handleDelete(index)}>
        Delete
      </button>
    </li>
  ));

  // ==== RETURN UI ====
  return (
    <>
      <h2>📋 To-Do List</h2>

      <div className="input-field">
        <input
          id="input-task"
          value={newTask.input}
          onChange={handleInputChange}
          placeholder="Type your task..."
        />
        <input
          id="input-date"
          type="date"
          value={newTask.date}
          onChange={handleDateChange}
        />
        <button id="add-btn" onClick={handleAdd}>
          Add Task
        </button>
        <button id="delete-btn" style={{ backgroundColor: "#444" }} onClick={clearAll}>
          Clear All
        </button>
        {showPopup && <div style={popupStyle}>{popupMessage}</div>}
      </div>

      <ol>{listItems}</ol>
    </>
  );
}

export default TodoList;
