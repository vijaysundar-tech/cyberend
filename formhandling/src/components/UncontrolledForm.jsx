import React, { useRef } from "react";

function UncontrolForm()
{
    let userRef = useRef("");
    const handleSubmit=(event)=>{
        event.preventDefault();
        alert("Username: "+userRef.current.value);
    }
    return(
        <div>
            <h1>Uncontrol Farm</h1>
            <h2>{userRef.current.value}</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">UserName :  </label>
                <input placeholder="User Name" type="text" id="name" ref={userRef}/>
                <br/><br/>
                <button type="submit">Click</button>
            </form>
        </div>
    )
}
export default UncontrolForm;