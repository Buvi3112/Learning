export default function TaskItem({title, description, priority, status, taskitem, handleStatus, handleEdit, handleDeleteTask}){
    return (
        <div className={taskitem}>
          <h3>{title}</h3>
          <p>{description}</p>
          <label><b>Priority : </b>{priority}</label><br/>
          <label><b>Status : </b>{status}</label>
          { status !== "Completed" && <button onClick={handleStatus}>Change Status</button>}
          <button onClick={handleEdit}>Edit</button>
          <button onClick={handleDeleteTask}>Delete</button>
        </div>
    );
}