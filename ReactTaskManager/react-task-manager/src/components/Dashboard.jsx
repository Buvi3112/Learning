export default function Dashboard({totalTasks, pendingTasks, completedTasks}){
    return (
        <>
          <h2>Task Dashboard</h2>
          <p>All Tasks : {totalTasks}</p>
          <p>Pending : {pendingTasks}</p>
          <p>Completed : {completedTasks}</p>
        </>
    );
}