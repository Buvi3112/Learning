export default function Dashboard({totalTasks, pendingTasks, completedTasks, inProgressTasks, dashboard}){
    return (
        <div className={dashboard}>
          <h2>Task Dashboard</h2>
          <p>All Tasks : {totalTasks}</p>
          <p>In Progress Tasks : {inProgressTasks}</p>
          <p>Pending : {pendingTasks}</p>
          <p>Completed : {completedTasks}</p>
        </div>
    );
}