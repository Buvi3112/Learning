import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TaskItem from './components/TaskItem';
import { useState } from 'react';

function App() {
  const [searchText, setSearchText] = useState('');
  
  const [tasks, setTasks] = useState([{
  id: 1,
  title: 'Learn React Props',
  description: 'Understand parent-child communication in React.',
 priority: 'High',
 status: 'In Progress'
 },
 {
  id: 2,
  title: 'Build Task Dashboard',
  description: 'Display total, pending, and completed task counts.',
  priority: 'Medium',
  status: 'Pending',
 },
 {
  id: 3,
  title: 'Practice React Hooks',
  description: 'Learn and practice useState and useEffect.',
  priority: 'Low',
  status: 'Completed',
 }]);
 const filterTask = searchText.trim() === "" ? tasks : tasks.filter((t) => t.title.toLowerCase().includes(searchText.trim().toLowerCase()))
 const totalTasks = tasks.length;
 const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
 const completedTasks = tasks.filter((t) => t.status === "Completed").length;
 const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
 function handleClick(){
    const newTask = tasks.map((a) => {
      if (a.id === 1){
        return {...a, status:"Completed"};
      }else{
        return a;
      }
    })
    setTasks(newTask)
  }
  function handleSearch(e){
    setSearchText(e.target.value);
    console.log(e.target.value.trim() === "")
    console.log(filterTask.length)
    //setFilterTask(newTask)
  }
  function handleStatus(key){
    const newTask = tasks.map((a) => {
      if (a.id === key){
        return {...a, status:a.status === "Pending" ? "In Progress" : "Completed"};
      }else{
        return a;
      }
    })
    setTasks(newTask)
  }
  function TaskList(taskList){
  return taskList.map((t)=>
      <TaskItem
        taskitem={t.status === "In Progress" ? 'task-item-inprogress' : t.status === "Pending" ? 'task-item-pending' : 'task-item-completed'}
        key={t.id}
        title={t.title}
        description={t.description}
        priority={t.priority}
        status={t.status}
        handleStatus={() => handleStatus(t.id)}
      />);
  }
  
  return (
    <div>
      <Header header="header"/>
      <Dashboard
        dashboard="dashboard"
        totalTasks={totalTasks}
        pendingTasks={pendingTasks}
        completedTasks={completedTasks}
        inProgressTasks={inProgressTasks}
      />
      <div className='searchContainer'>
        <input type="search" onChange={handleSearch} name="searchText" value={searchText} placeholder='Search Tasks' aria-label="Search"/>
      </div>
      <button onClick={handleClick}>Mark First Task Completed</button>

      { (filterTask.length <= 0) ? <p>No tasks found</p> : TaskList(filterTask)}
    </div>
  );
}

export default App;