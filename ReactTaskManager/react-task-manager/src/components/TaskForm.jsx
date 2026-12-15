import { useEffect } from "react";
import { useForm } from "react-hook-form";
import TaskPreview from "./TaskPreview";
export default function TaskForm({handleAddTask, handleCancelEdit, editTask, handleEditTask}){
    const { register, handleSubmit, setError, setValue, control, clearErrors, reset, formState:{errors, isValid, isSubmitting, isSubmitSuccessful, isDirty}} = useForm({
        defaultValues:{
            title:"",
            description:"",
            email:"",
            priority:"Medium",
            status:"Pending"
        },
        mode:"onChange"
    });

    useEffect(() => {
        clearErrors();
        if (editTask === null){
            reset();
        }else {
            reset({
                id: editTask.id,
                title: editTask.title,
                description: editTask.description,
                email: editTask.email,
                priority: editTask.priority,
                status: editTask.status
            })
        }
    }, [editTask, reset, clearErrors])
    function handleReset(){
        reset();
        handleCancelEdit();
    }
    function submitForm(data){
        if (editTask === null){
            handleAddTask(data);
        }else{
            handleEditTask(data)
        }
    }

    function handlePriority(){
        setValue('priority', 'High', {
            shouldDirty:true,
            shouldValidate:true,
            shouldTouch:true
        })
    }
    return (
        <form className="task-form" onSubmit={handleSubmit(submitForm)}>
            <div className="form-header">
                {editTask === null ? <h2>Create New Task</h2> : <h2>Edit Task</h2>}
                <p>Assign a clear Objective and set expectations for your team</p>
            </div>
            <div className="form-group">
               <label htmlFor="title">Task Title : </label>
               <input type="text" id="title" placeholder="eg: Follow up with Lead" {...register('title', { validate : value => value.trim() !== "" || 'Title is required',
                minLength:{
                    value:3,
                    message:'Title must contain at least 3 characters'
                },
                maxLength:{
                    value:50,
                    message:'Title cannot exceed 50 characters'
                }
               })}/>
               { errors.title && <p className="form-error">{errors.title.message}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="description">Description : </label>
              <textarea id="description" {...register('description', {validate:value => value.trim() !== "" || "Description is required",
                minLength:{
                    value:10,
                    message:'Description must contain at least 10 characters'
                },
                maxLength:{
                    value:200,
                    message:'Description cannot exceed 200 characters'
                }
              })}></textarea>
              { errors.description && <p className="form-error">{errors.description.message}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="email">Email : </label>
              <input type="email" id="email" {...register('email', { required: 'Email is required',
              pattern:{
                value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid Email Address"
              }
              })}/>
              { errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>
              
            <div className="form-group">
              <label htmlFor="priority">Priority Level : </label>
              <select id="priority" {...register('priority', {validate:value => value.trim() !== "" || 'Priority is required'})}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
            { errors.priority && <p className="form-error">{errors.priority.message}</p>}
              
            <div className="form-group">
               <label htmlFor="status">Initial Status : </label>
               <select id="status" {...register('status', { validate : value => value.trim() !== "" || 'Status is required'})}>
                <option value="In Progress">In Progress</option>
                <option value="Pending">Pending</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
            { errors.status && <p className="form-error">{errors.status.message}</p>}
              
            <div className="form-actions">
              <button type="button" className="form-cancel" onClick={handleReset}>Cancel</button>
              {/* {editTask === null ? <button className="form-submit"  type="submit">Create Task</button> : <button className="form-submit" type="submit">Update Task</button>} */}
              <button className="form-submit" disabled={isSubmitting || !isValid || !isDirty}  type="submit">{isSubmitting ? "Saving Task" : (editTask === null ? "Create Task" : "Update Task")}</button>
            </div>
            {isSubmitSuccessful && <p>Task saved successfully!</p>}

            {/* <TaskPreview control={control}/> */}
            <button type="button" onClick={handlePriority}>Change Priority</button>
        </form>
    );
}