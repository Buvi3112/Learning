import {memo, useContext, useCallback} from 'react';
import { TaskContext } from '../context/TaskContext';

function TaskItem({id, title, description, priority, status, handleEdit, handleDeleteTask}){
    const {tasks, dispatch} = useContext(TaskContext);

    const handleStatus = useCallback((key) => {
        dispatch({type:'CHANGE-STATUS', payload:key})
      }, [])

    return (
        <div className="task-card">
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="task-details">
            <label><b>Priority : </b><span className={`priority-badge ${priority.toLowerCase()}`}>{priority}</span></label>
            <label><b>Status : </b><span className={`status-badge ${status.toLowerCase().replace(" ", "-")}`}>{status}</span></label>
          </div>
          <div className="task-actions">
            { status !== "Completed" && 
                <button className="status-btn" onClick={() => handleStatus(id)}>
                    Change Status
                </button>
            }
            <button type="button" className="edit-btn" onClick={() => handleEdit(id)}>Edit</button>
            <button type="button" className="delete-btn" onClick={() => handleDeleteTask(id)}>Delete</button>
          </div>
          
        </div>
    );
}

export default memo(TaskItem);