import {React, useEffect, useState} from 'react'
import { supabase } from './supabaseClient'

const TestSupabase = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getTasks();
  }, []);

  async function getTasks() {
    let { data, error } = await supabase.from("tasks").select("*");
    if (error) console.error(error);
    else setTasks(data);
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Supabase Connection Test</h1>
      <pre className="bg-gray-100 p-2 rounded">
        {JSON.stringify(tasks, null, 2)}
      </pre>
    </div>
  );
}

export default TestSupabase