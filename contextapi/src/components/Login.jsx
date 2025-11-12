import React, { useContext } from "react";
import UserDataContext from "../context/UserContext";
import useUser from "../customHook/userHook";

function Login()
{
    let {setUser} = useUser();
    function handleUserData()
    {
        setUser(
            {
                name:"vijay",
                email:"vijay@gmail.com"
            }
        )
    } 
    return(
        <div>
            <button onClick={handleUserData}>Login User</button>
        </div>
    )
}
export default Login;