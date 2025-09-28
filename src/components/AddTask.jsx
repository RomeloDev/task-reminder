import { useState } from "react";
import { supabase } from "../supabaseClient";

function AddTask({ onTaskAdded }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueTime, setDueTime] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    const { error } = await supabase.from("tasks").insert([
      {
        title,
        description,
        due_time: dueTime,
      },
    ]);

    if (error) {
      console.error("Error adding task:", error);
    } else {
      setTitle("");
      setDescription("");
      setDueTime("");
      onTaskAdded(); // refresh parent list
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 mb-6 bg-white rounded shadow-md"
    >
      <input
        className="w-full p-2 mb-2 border rounded"
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        className="w-full p-2 mb-2 border rounded"
        placeholder="Task description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        className="w-full p-2 mb-2 border rounded"
        type="datetime-local"
        value={dueTime}
        onChange={(e) => setDueTime(e.target.value)}
        required
      />
      <button className="w-full bg-green-500 text-white py-2 rounded">
        Add Task
      </button>
    </form>
  );
}

export default AddTask;
