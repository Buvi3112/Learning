import './App.css';
import { useState, useMemo, useCallback, lazy, Suspense, useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Tasks from './pages/Tasks';
import TaskDashboard from './pages/Dashboard';
import MainLayout from './components/MainLayout';
import { TaskContext } from './context/TaskContext';
import ErrorBoundary from './components/ErrorBoundary'
import PasswordForm from './components/PasswordForm';

const Reports = lazy(() => import('./pages/Reports'));
const Settings = lazy(() => import('./pages/Settings'));

function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedStatus, setStatus] = useState('All');
  const [selectedPriority, setPriority] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const {tasks, dispatch} = useContext(TaskContext);

  const filterTask = useMemo(() => {
    return tasks.filter((t) => {
      const taskSearchResult = (searchText.trim() !== "" && t.title.toLowerCase().includes(searchText.trim().toLowerCase())) || searchText.trim() === "";
      const statusSearchResult = t.status === selectedStatus || selectedStatus === "All";
      const prioritySearchResult = selectedPriority === "All" || t.priority === selectedPriority;

      return taskSearchResult && statusSearchResult && prioritySearchResult;
    })  
  }, [tasks,searchText,selectedStatus,selectedPriority])
  
  

  function handleSearch(e){
    setSearchText(e.target.value);
  }
  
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
      <Routes>
        <Route element={<MainLayout/>}>
          <Route index element={<TaskDashboard/>}/>
          
          <Route path='tasks' element={
            <ErrorBoundary>
              <Tasks 
                handleSearch={handleSearch}
                searchText={searchText}
                selectedStatus={selectedStatus}
                handleSearchStatus={handleSearchStatus}
                selectedPriority={selectedPriority}
                handleSearchPriority={handleSearchPriority}
                setIsFormOpen={setIsFormOpen}
                setEditingTask={setEditingTask}
                isFormOpen={isFormOpen}
                handleAddTask={handleAddTask}
                editingTask={editingTask}
                handleCancelEdit={handleCancelEdit}
                handleEditTask={handleEditTask}
                filterTask={filterTask}
                handleEdit={handleEdit}
                handleDeleteTask={handleDeleteTask}
                />
            </ErrorBoundary>
          }/>   
        <Route path='reports' element={
          <Suspense fallback={<p>"Loading Reports..."</p>}>
            <Reports/>
          </Suspense>}
        />  
        <Route path='settings' element={
          <Suspense fallback={<p>"Loading Settings..."</p>}>
            <Settings/>
          </Suspense>
        }/>
        <Route path='password' element={<PasswordForm/>}/>
        </Route>
      </Routes>
  );
}

export default App;