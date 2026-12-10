import { useReducer, useEffect } from 'react';



function tasksReducer(state, action){
    switch(action.type){
        case 'ADD-TASK':
            return [...state, action.payload];

        case 'EDIT-TASK':
            return state.map((s) => {
                return s.id === action.payload.id ? {...s, ...action.payload} : s;
            })
        
        case 'DELETE-TASK':
            return state.filter((s) => s.id !== action.payload);

        case 'CHANGE-STATUS':
            return state.map((s) => {
                if (s.id === action.payload && s.status !== "Completed"){
                    return {...s, status:s.status === "Pending" ? "In Progress" : "Completed"};
                }else{
                    return s;
                }
            });

        default:
            return state;
        
    }
}

export default function useTasks() {
    function getInitialTasks(){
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
    }
    const [tasks, dispatch] = useReducer(tasksReducer, undefined, getInitialTasks)

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }, [tasks]);

    return {tasks, dispatch};
}