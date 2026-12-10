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
                id: editTask.id,
                title: editTask.title,
                description: editTask.description,
                priority: editTask.priority,
                status: editTask.status
            })
        }
    }, [editTask])
    function handleChange(e){
        const {name, value} = e.target;
        setForm(prevForm =>   ({
            ...prevForm,
            [name] : value
        }))
        let err = {...error}
        if (name === "title" || name === "description"){
            err[name] = value.trim() === "" ? (name == "title" ? "Title" : "Description") + " is Required" : ""
        }
        setErrors(err);     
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
        handleCancelEdit();
        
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
        <form className="task-form" onSubmit={submitForm}>
            <div className="form-header">
                {editTask === null ? <h2>Create New Task</h2> : <h2>Edit Task</h2>}
                <p>Assign a clear Objective and set expectations for your team</p>
            </div>
            <div className="form-group">
               <label htmlFor="title">Task Title : </label>
               <input type="text" id="title" onChange={handleChange} name="title" value={form.title} placeholder="eg: Follow up with Lead"/>
               { error.title !== "" && <p className="form-error">{error.title}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="description">Description : </label>
              <textarea id="description" name="description" onChange={handleChange} value={form.description}></textarea>
              { error.description !== "" && <p className="form-error">{error.description}</p>}
            </div>
              
            <div className="form-group">
              <label htmlFor="priority">Priority Level : </label>
              <select id="priority" name="priority" onChange={handleChange} value={form.priority}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              { error.priority !== "" && <p className="form-error">{error.priority}</p>}
            </div>
              
            <div className="form-group">
               <label htmlFor="status">Initial Status : </label>
               <select id="status" name="status" onChange={handleChange} value={form.status}>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
              { error.status !== "" && <p className="form-error">{error.status}</p>}
            </div>
              
            <div className="form-actions">
              <button type="button" className="form-cancel" onClick={handleCancelEdit}>Cancel</button>
              {editTask === null ? <button className="form-submit" type="submit">Create Task</button> : <button className="form-submit" type="submit">Update Task</button>}
            </div>
        </form>
    );
}