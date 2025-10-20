import { useState } from "react";

export default function App(){
  const [tasks, setTask] = useState([]);
  const [newTask, setNewTask] = useState("")

  const addTask = () => {
    if (newTask.trim() === "") return; 
      setTask([...tasks, {text: newTask, done: false}]);
      setNewTask("");
  }

  const toggleDone = (index) =>{
    const updated = tasks.map((task, i) => 
      i === index ? {...task, done: !task.done} : task
    )

    setTask(updated);
  }
  const removeTask = (index) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin menghapus data ini?"
    );

    if(!confirmDelete) return;
    
    const newTask = tasks.filter((_, i) => i !== index);
    setTask(newTask);
  }

  return(
    <div>
      <div>
      <h1>To Do List</h1>
      <input type="text" value={newTask} placeholder="Masukkan nama task.." 
      onChange={(e) => setNewTask(e.target.value)} 
      onKeyDown={(e) => e.key === "Enter" && addTask()}
      />
      <button onClick={addTask} style={{marginLeft: "10px"}}>Tambah</button>
      
      </div>

      <ul>
        {tasks.map((task, index) => (
          <li key={index}> 
            <span><button onClick={() => toggleDone(index)} style={{marginTop: "10px"}}>{task.text} </button></span>
            <span> {task.done === true ? "- done" : "- undone"} </span>
            <button onClick={() => removeTask(index)}>Hapus</button>
          </li>
        ))}
      </ul>
    </div>
  )
}