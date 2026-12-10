import { useEffect, useState } from 'react';

export default function useTasks() {
    const [tasks, setTasks] = useState(() => {
        let staticTask = [{
                id: 1,
                title: 'Learn React Props',
                description: 'Understand parent-child communication in React.',
                priority: 'High',
                status: 'In Progress'
            },
            {
                id: 2,
                title: 'Build Task Dashboard',
                description: 'Display total, pending, and completed task counts.',
                priority: 'Medium',
                status: 'Pending',
            },
            {
                id: 3,
                title: 'Practice React Hooks',
                description: 'Learn and practice useState and useEffect.',
                priority: 'Low',
                status: 'Completed',
        }]
        try {
            let storedTask = JSON.parse(localStorage.getItem("tasks"));
            return  Array.isArray(storedTask) ? storedTask : staticTask;
        }catch (err){
            return staticTask;
        }
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks]);

    return {tasks, setTasks};
}