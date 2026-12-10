import TaskItem from "./TaskItem";

export default function TaskList({taskList, handleStatus, handleEdit, handleDeleteTask}){
  return taskList.map((t)=>
      <TaskItem
        key={t.id}
        id={t.id}
        title={t.title}
        description={t.description}
        priority={t.priority}
        status={t.status}
        handleStatus={handleStatus}
        handleEdit={handleEdit}
        handleDeleteTask={handleDeleteTask}
      />
    );
}