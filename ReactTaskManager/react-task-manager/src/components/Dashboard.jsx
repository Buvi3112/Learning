export default function Dashboard({totalTasks, pendingTasks, completedTasks, inProgressTasks, dashboard}){
    return (
        <div className={dashboard}>
          <h2>Task Dashboard</h2>
            <div className="dashboard-cards">
                <div className="dashboard-card total-card">
                    <h3>All Tasks</h3>
                    <p>{totalTasks}</p>
                </div>
                <div className="dashboard-card progress-card">
                    <h3>In Progress</h3>
                    <p>{inProgressTasks}</p>
                </div>
                <div className="dashboard-card pending-card">
                    <h3>Pending</h3>
                    <p>{pendingTasks}</p>
                </div>
                <div className="dashboard-card completed-card">
                    <h3>Completed</h3>
                    <p>{completedTasks}</p>
                </div>
            </div>
        </div>
    );
}