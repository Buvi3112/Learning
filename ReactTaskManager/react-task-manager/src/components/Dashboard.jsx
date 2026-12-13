import { useContext, useMemo } from "react";
import { TaskContext } from "../context/TaskContext";

export default function Dashboard({dashboard}){
    const {tasks, dispatch} = useContext(TaskContext);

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