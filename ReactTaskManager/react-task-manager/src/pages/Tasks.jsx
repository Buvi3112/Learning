import Dashboard from "../components/Dashboard";
import TaskForm from "../components/TaskForm";
import Modal from "../components/Modal";
import TaskList from "../components/TaskList";

export default function Tasks({handleSearch,searchText,selectedStatus,handleSearchStatus,selectedPriority,handleSearchPriority,setIsFormOpen,setEditingTask,isFormOpen,handleAddTask,editingTask,handleCancelEdit,handleEditTask,filterTask,handleEdit,handleDeleteTask}){
    return (
        <div>
            <Dashboard dashboard="dashboard"/>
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

      { (filterTask.length <= 0) ? <p>No tasks found</p> : <TaskList taskList={filterTask} handleEdit={handleEdit} handleDeleteTask={handleDeleteTask}></TaskList>}
        </div>
    );
}