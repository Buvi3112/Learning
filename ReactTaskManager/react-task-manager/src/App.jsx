import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TaskItem from './components/TaskItem';
import { useEffect, useState, useMemo } from 'react';
import TaskForm from './components/TaskForm';
import Modal from './components/Modal';
import useTasks from './hooks/useTasks';

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedStatus, setStatus] = useState('All');
  const [selectedPriority, setPriority] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { tasks, setTasks} = useTasks();

  const filterTask = useMemo(() => {
    return tasks.filter((t) => {
      const taskSearchResult = (searchText.trim() !== "" && t.title.toLowerCase().includes(searchText.trim().toLowerCase())) || searchText.trim() === "";
      const statusSearchResult = t.status === selectedStatus || selectedStatus === "All";
      const prioritySearchResult = selectedPriority === "All" || t.priority === selectedPriority;

      return taskSearchResult && statusSearchResult && prioritySearchResult;
    })  
  }, [tasks,searchText,selectedStatus,selectedPriority])
  
  const dashboardCount = useMemo(() => {
    return tasks.reduce((acc, t) => {
      acc.pendingTasks = t.status === "Pending" ? (acc.pendingTasks + 1) : acc.pendingTasks;
      acc.completedTasks = t.status === "Completed" ? (acc.completedTasks + 1) : acc.completedTasks;
      acc.inProgressTasks = t.status === "In Progress" ? (acc.inProgressTasks + 1) : acc.inProgressTasks;
      acc.totalTasks += 1;

      return acc;
    }, {totalTasks : 0, pendingTasks : 0, completedTasks :0, inProgressTasks :0});
  }, [tasks])

  const {totalTasks , pendingTasks , completedTasks , inProgressTasks} = dashboardCount;
//  const totalTasks = tasks.length;
//  const pendingTasks = tasks.filter((t) => t.status === "Pending").length;
//  const completedTasks = tasks.filter((t) => t.status === "Completed").length;
//  const inProgressTasks = tasks.filter((t) => t.status === "In Progress").length;
  function handleSearch(e){
    setSearchText(e.target.value);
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
  function handleEdit(id){
    const editTask = tasks.find((t) => t.id === id)
    setEditingTask(editTask);
    setIsFormOpen(true);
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
        handleEdit={() => handleEdit(t.id)}
        handleDeleteTask={() => handleDeleteTask(t.id)}
      />);
  }
  function handleSearchStatus(e){
    setStatus(e.target.value)
  }
  function handleSearchPriority(e){
    setPriority(e.target.value)
  }
  function handleAddTask(newTask){
    const addTask = {
      ...newTask,
      id : crypto.randomUUID()
    }
    setTasks(prevTask => [
      ...prevTask,
      addTask
    ])
    setIsFormOpen(false);
  }
  function handleCancelEdit(){
    setEditingTask(null);
    setIsFormOpen(false);
  }
  function handleEditTask(updateTask){
    setTasks(prevTask => prevTask.map((t) => {
      if (t.id === editingTask.id){
        return {...t, ...updateTask}
      }else{
        return t;
      }
    }))
    setEditingTask(null);
    setIsFormOpen(false);
  }
  function handleDeleteTask(id){
    let value = window.confirm("Are you sure you want to delete this task "+id);
    if (value){
        setTasks(prevTask => prevTask.filter(t => t.id !== id));
    }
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
      <div className='filterControls'>
        <select name="selectedStatus" value={selectedStatus} onChange={handleSearchStatus}>
          <option value='All'>All Status</option>
          <option value='In Progress'>In Progress</option>
          <option value='Pending'>Pending</option>
          <option value='Completed'>Completed</option>
        </select>
        <select name="selectedPriority" value={selectedPriority} onChange={handleSearchPriority}>
          <option value='All'>All Priorities</option>
          <option value='Low'>Low</option>
          <option value='Medium'>Medium</option>
          <option value='High'>High</option>
        </select>
      </div>
      <button className='create-task-btn' onClick={() => {setIsFormOpen(true);setEditingTask(null);}}>
        Create New Task
      </button>
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
      <TaskForm handleAddTask={handleAddTask} editTask={editingTask} handleCancelEdit={handleCancelEdit} handleEditTask={handleEditTask}/>
      </Modal>

      { (filterTask.length <= 0) ? <p>No tasks found</p> : TaskList(filterTask)}
    </div>
  );
}

export default App;