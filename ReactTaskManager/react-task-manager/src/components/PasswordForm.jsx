import { useEffect } from "react";
import { useForm } from "react-hook-form";

export default function PasswordForm(){
    const {register, watch, reset, trigger, handleSubmit, formState:{errors, touchedFields}} = useForm({
        defaultValues: {
            password: "",
            confirmPassword: ""
        }
    });

    const password = watch("password");

    useEffect(() => {
        if (touchedFields.password && touchedFields.confirmPassword){
            trigger("confirmPassword");
        }
    }, [trigger, password])

    function handleReset(){
        reset();
    }

    function submitForm(){
        console.log("Password changed successfully")
    }

    return (
        <form className="task-form" onSubmit={handleSubmit(submitForm)}>
            <div className="form-header">
                <h2>Change Password</h2>
            </div>
            <div className="form-group">
               <label htmlFor="password">Password : </label>
               <input type="password" id="password" {...register('password', { validate : value => value.trim() !== "" || 'Password is required',
                minLength:{
                    value:8,
                    message:'Password must contain at least 8 characters'
                },
                maxLength:{
                    value:63,
                    message:'Password cannot exceed 63 characters'
                }
               })}/>
               { errors.password && <p className="form-error">{errors.password.message}</p>}
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password : </label>
              <input type="password" id="confirmPassword" {...register('confirmPassword', {validate:value => 
                { 
                    if (value.trim() === "") {
                        return "Confirm Password is required";
                    }
                    return value === password || 'Passwords do not match';
                }
              })}/>
              { errors.confirmPassword && <p className="form-error">{errors.confirmPassword.message}</p>}
            </div>
            <div className="form-actions">
              <button type="button" className="form-cancel" onClick={handleReset}>Cancel</button>
              <button className="form-submit" type="submit">Change Password</button>
            </div>
        </form>
    );
}