import { NavLink } from "react-router-dom";

export default function Navbar(){
    return (
        <div className="navbar">
            <NavLink to="/" end className={({isActive}) => isActive ? "active" : ""}>Dashboard</NavLink>
            <NavLink to={'/tasks'} className={({isActive}) => isActive ? "active" : ""}>Tasks</NavLink>
            <NavLink to={'/reports'} className={({isActive}) => isActive ? "active" : ""}>Reports</NavLink>
            <NavLink to={'/settings'} className={({isActive}) => isActive ? "active" : ""}>Settings</NavLink>
            <NavLink to={'/password'} className={({isActive}) => isActive ? "active" : ""}>Change Password</NavLink>
        </div>
    );
}