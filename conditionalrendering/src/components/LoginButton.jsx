import React, { useState } from "react";
function LoginButton()
{
    let [isLogined,setIsLogined] = useState(false);
    let message;
    if(isLogined)
    {
        message = "Welcome to user page";
    }
    else{
        message = "login First!";
    }
    return(
        <div>
            <h1>{message}</h1>
            <button onClick={() => setIsLogined(!isLogined)}>
                {isLogined ? "Logout":"Login"}
            </button>
        </div>
    )
}
export default LoginButton;

export function HideMessage()
{
    let [HideMessage,setHideMessage] = useState(false);
    return(
        <div>
            <h2>Short-circuit condition rendering</h2>
            <button onClick={() => setHideMessage(!HideMessage)}>
                {HideMessage ? "hide message" : "show message"}
            </button>
        </div>
    )
}