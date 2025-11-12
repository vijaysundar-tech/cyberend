import React, { useContext } from "react";
import UserDataContext from "../context/UserContext";
import useUser from "../customHook/userHook";
function Profile()
{
    let {user,setUser} = useUser();
    function handleUserLogout()
    {
        setUser(null);
    }
    return(
        <div>
            {
                user ? (<div>
                    <h1>User profile</h1>
                    <h2>name:{user.name}</h2>
                    <h3>email:{user.email}</h3>
                    <button onClick={handleUserLogout}>Logout</button>
                </div>) : (<p>Login first !!!</p>)
            }
        </div>
    )
}
export default Profile;