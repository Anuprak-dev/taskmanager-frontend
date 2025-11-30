import React, { useState, useEffect } from "react";
import axios from "axios";
import "./TaskManager.css";

function TaskManager({ user }) {
  const [tasks, setTasks] = useState([]);
  const [headerInput, setHeaderInput] = useState("");
  const [descInput, setDescInput] = useState("");

  const fetchTasks = async () => {
    if (!user || !user.id) return;
    try {
      const response = await axios.get(`http://localhost:8080/api/tasks/${user.id}`);
      setTasks(response.data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [user]);

  const addTask = async () => {
    if (!headerInput.trim() || !descInput.trim()) return;
    try {
      const response = await axios.post(`http://localhost:8080/api/tasks/${user.id}`, {
        header: headerInput,
        desc: descInput,
        completed: false,
      });
      setTasks([...tasks, response.data]);
      setHeaderInput("");
      setDescInput("");
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const toggleTask = async (task) => {
    try {
      const updatedTask = { ...task, completed: !task.completed };
      await axios.put(`http://localhost:8080/api/tasks/${task.id}`, updatedTask);
      setTasks(tasks.map(t => t.id === task.id ? updatedTask : t));
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`http://localhost:8080/api/tasks/${taskId}`);
      setTasks(tasks.filter(t => t.id !== taskId));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return (
    <div className="app">
      <h1>{user.email}'s Task Manager</h1>
      <button className="logout-btn" onClick={() => window.location.reload()}>
        Logout
      </button>

      <div className="task-input">
        <input
          type="text"
          placeholder="Header"
          value={headerInput}
          onChange={(e) => setHeaderInput(e.target.value)}
        />
        <input
          type="text"
          placeholder="Description"
          value={descInput}
          onChange={(e) => setDescInput(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task.id} className={task.completed ? "completed" : ""}>
            <h3 onClick={() => toggleTask(task)}>{task.header}</h3>
            <p>{task.desc}</p>
            <button onClick={() => deleteTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
