export default function TaskItem({title, description, priority, status, handleStatus, handleEdit, handleDeleteTask}){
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
                <button className="status-btn" onClick={handleStatus}>
                    Change Status
                </button>
            }
            <button type="button" className="edit-btn" onClick={handleEdit}>Edit</button>
            <button type="button" className="delete-btn" onClick={handleDeleteTask}>Delete</button>
          </div>
          
        </div>
    );
}