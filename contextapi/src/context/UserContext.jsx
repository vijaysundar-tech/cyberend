import React, { createContext, useState } from "react";
// step 1 create context
const UserDataContext = createContext();
export const UserProvider = ({children})=>
{
    let [user,setUser] = useState(null);
    return(
        <UserDataContext.Provider value={{user,setUser}}>
            {children}
        </UserDataContext.Provider>
    )
}
export default UserDataContext;