import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

function TaskList({ refresh }) {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, [refresh]);

  async function fetchTasks() {
    let { data, error } = await supabase
      .from("tasks")
      .select("*")
      .order("due_time", { ascending: true });

    if (error) console.error("Error fetching tasks:", error);
    else setTasks(data);
  }

  async function toggleComplete(id, current) {
    const { error } = await supabase
      .from("tasks")
      .update({ completed: !current })
      .eq("id", id);

    if (error) console.error("Error updating task:", error);
    else fetchTasks();
  }

  async function deleteTask(id) {
    const { error } = await supabase.from("tasks").delete().eq("id", id);
    if (error) console.error("Error deleting task:", error);
    else fetchTasks();
  }

  return (
    <div>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet. Add one above 👆</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex justify-between items-center p-3 rounded shadow ${
                task.completed ? "bg-green-200" : "bg-gray-100"
              }`}
            >
              <div>
                <h2 className="font-bold">{task.title}</h2>
                <p className="text-sm text-gray-700">{task.description}</p>
                <span className="text-xs text-gray-500">
                  Due: {new Date(task.due_time).toLocaleString()}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  className="px-2 py-1 text-sm bg-blue-500 text-white rounded"
                  onClick={() => toggleComplete(task.id, task.completed)}
                >
                  {task.completed ? "Undo" : "Done"}
                </button>
                <button
                  className="px-2 py-1 text-sm bg-red-500 text-white rounded"
                  onClick={() => deleteTask(task.id)}
                >
                  X
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
