import React from "react";
import { NavLink, Outlet } from "react-router-dom";
function College()
{
    return(
        <div>
            <h1>Welcome to College page</h1>
            <nav>
                <NavLink to="student" style={({isActive})=>({
                    color: isActive ? "blue":"black",
                    fontWeight: isActive ? "bold":"normal",
                    textDecoration: isActive ? "underline":"none"
                })}
                >Student</NavLink>
                <NavLink to="details" style={({isActive})=>({
                    color: isActive ? "blue":"black",
                    fontWeight: isActive ? "bold":"normal",
                    textDecoration: isActive ? "underline":"none"
                })}
                >Details</NavLink>
                <NavLink to="department" style={({isActive})=>({
                    color: isActive ? "blue":"black",
                    fontWeight: isActive ? "bold":"normal",
                    textDecoration: isActive ? "underline":"none"
                })}
                >Department</NavLink>
            </nav>
            <Outlet/>
        </div>
    )
}
export default College;