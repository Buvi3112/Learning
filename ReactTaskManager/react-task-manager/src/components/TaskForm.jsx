import { useState, useEffect } from "react";
export default function TaskForm({handleAddTask, handleCancelEdit, editTask, handleEditTask}){
    const [form, setForm] = useState({
        title:"",
        description:"",
        priority:"Medium",
        status:"Pending"
    })
    const [error, setErrors] = useState({
        title:"",
        description:"",
        priority:"",
        status:""
    })
    useEffect(() => {
        setErrors({
            title:"",
            description:"",
            priority:"",
            status:""
        })
        if (editTask === null){
            setForm({
                title:"",
                description:"",
                priority:"Medium",
                status:"Pending"
            })
        }else {
            setForm({
                title: editTask.title,
                description: editTask.description,
                priority: editTask.priority,
                status: editTask.status
            })
        }
    }, [editTask])
    function handleChange(e){
        const {name, value} = e.target;
        setForm({
            ...form,
            [name] : value
        })
        let err = {...error}
        if (name === "title" || name === "description"){
            err[name] = value.trim() === "" ? (name == "title" ? "Title" : "Description") + " is Required" : ""
        }
        setErrors(err);     
    }
    function handleBackForm(e){
        e.preventDefault();
    }
    function handleReset(e){
        e.preventDefault();
        setForm({
            title:"",
            description:"",
            priority:"Medium",
            status:"Pending"
        })
        setErrors({
        title:"",
        description:"",
        priority:"",
        status:""
        })
        if (editTask !== null){
            handleCancelEdit();
        }  
    }
    function submitForm(e){
        e.preventDefault();
        let err = {
            title: form.title.trim() === "" ? "Title is required" : "",
            description: form.description.trim() === "" ? "description is required" : "",
            priority : "",
            status: ""
        };
        setErrors(err);
        if (Object.values(err).some((m) => m.trim() !== "")){
           return;
        }
        if (editTask === null){
            handleAddTask(form);
        }else{
            handleEditTask(form)
        }
    }
    return (
        <form onSubmit={submitForm}>
            <div className="form-header">
                <button type="button" onClick={handleBackForm}>&lsaquo;</button>
                {editTask === null ? <h2>Create New Task</h2> : <h2>Edit Task</h2>}<br/>
                <p>Assign a clear Objective and set expectations for your team</p>
            </div>
    
            <label htmlFor="title">Task Title : </label>
            <input type="text" id="title" onChange={handleChange} name="title" value={form.title} placeholder="eg: Follow up with Lead"/><br/>
            { error.title !== "" && <p>{error.title}</p>}
            <label htmlFor="description">Description : </label>
            <textarea id="description" name="description" onChange={handleChange} value={form.description}></textarea><br/>
            { error.description !== "" && <p>{error.description}</p>}
            <label htmlFor="priority">Priority Level : </label>
            <select id="priority" name="priority" onChange={handleChange} value={form.priority}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select><br/>
            <label htmlFor="status">Initial Status : </label>
            <select id="status" name="status" onChange={handleChange} value={form.status}>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
            </select><br/>
            <button type="button" onClick={handleReset}>Cancel</button>
            {editTask === null ? <button type="submit">Create Task</button> : <button type="submit">Update Task</button>}
        </form>
    );
}