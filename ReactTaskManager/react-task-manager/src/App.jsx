import './App.css';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TaskItem from './components/TaskItem';
import { useEffect, useState, useMemo, useCallback, lazy, Suspense } from 'react';
import TaskForm from './components/TaskForm';
import Modal from './components/Modal';
import useTasks from './hooks/useTasks';
import TaskList from './components/TaskList';

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedStatus, setStatus] = useState('All');
  const [selectedPriority, setPriority] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { tasks, dispatch} = useTasks();
  const [showAdditionalComponents, setshowAdditionalComponents] = useState(false);
  const TaskReports = lazy(() => import('./components/TaskReports'));
  const TaskHistory = lazy(() => import('./components/TaskHistory').then((module) => ({
                        default : module.TaskHistory
                      })));
  const TaskSetting = lazy(() => import('./components/TaskSettings'));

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

  function handleSearch(e){
    setSearchText(e.target.value);
  }
  const handleStatus = useCallback((key) => {
    dispatch({type:'CHANGE-STATUS', payload:key})
  }, [])
  const handleEdit = useCallback((id) => {
    const editTask = tasks.find((t) => t.id === id)
    setEditingTask(editTask);
    setIsFormOpen(true);
  },[tasks]);
  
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
    dispatch({
      type: 'ADD-TASK',
      payload: addTask
    })
    setIsFormOpen(false);
  }
  function handleCancelEdit(){
    setEditingTask(null);
    setIsFormOpen(false);
  }
  function handleEditTask(updateTask){
    dispatch({
      type: 'EDIT-TASK',
      payload: updateTask
    })
    setEditingTask(null);
    setIsFormOpen(false);
  }
  const handleDeleteTask = useCallback((id) => {
    let value = window.confirm("Are you sure you want to delete this task "+id);
    if (value){
      dispatch({type: 'DELETE-TASK', payload:id})
    }
  }, [])
  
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
      {showAdditionalComponents && 
        <div>
          <Suspense fallback={<p>Loading Reports...</p>}>
            <TaskReports></TaskReports>
          </Suspense>
          <Suspense fallback={<p>Loading Settings...</p>}>
            <TaskSetting></TaskSetting>
          </Suspense>
          <Suspense fallback={<p>Loading History...</p>}>
            <TaskHistory></TaskHistory>
          </Suspense>
        </div>
      } 
      <button className='create-task-btn' onClick={() => setshowAdditionalComponents(prev => !prev)}>
        {showAdditionalComponents ? "Hide Reports" : "View Reports"}
      </button>
      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)}>
      <TaskForm handleAddTask={handleAddTask} editTask={editingTask} handleCancelEdit={handleCancelEdit} handleEditTask={handleEditTask}/>
      </Modal>

      { (filterTask.length <= 0) ? <p>No tasks found</p> : <TaskList taskList={filterTask} handleStatus={handleStatus} handleEdit={handleEdit} handleDeleteTask={handleDeleteTask}></TaskList>}
    </div>
  );
}

export default App;