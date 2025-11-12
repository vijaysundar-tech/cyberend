import React, { useContext } from "react";
import UserDataContext from "../context/UserContext";
function useUser()
{
    let context = useContext(UserDataContext);
    return context; //{user,setUser}
}
export default useUser;