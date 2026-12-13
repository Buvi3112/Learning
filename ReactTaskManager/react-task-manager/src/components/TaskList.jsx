import TaskItem from "./TaskItem";

export default function TaskList({taskList, handleEdit, handleDeleteTask}){
  return taskList.map((t)=>
      <TaskItem
        key={t.id}
        id={t.id}
        title={t.title}
        description={t.description}
        priority={t.priority}
        status={t.status}
        handleEdit={handleEdit}
        handleDeleteTask={handleDeleteTask}
      />
    );
}