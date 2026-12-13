import { createContext } from "react";
import useTasks from "../hooks/useTasks";

export const TaskContext = createContext();
    

export default function TaskProvider({children}){
    const {tasks, dispatch} = useTasks();
    return (
        <TaskContext.Provider value={{tasks, dispatch}}>
            {children}
        </TaskContext.Provider>
    );
}