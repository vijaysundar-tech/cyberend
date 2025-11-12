import React, { useState } from "react";

function ControlFarm()
{
    let [name,setState] = useState();
    // Logic for submit form
    const handleSubmit=(event)=>{
        event.preventDefault();
        alert("Username: "+name);
    }
    const handleChange =(event)=>{
        console.log(event.target.value);
        setState(event.target.value)
    };
    return(
        <div>
            <h1>Control Form</h1>
            <h2>{name}</h2>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">UserName :  </label>
                <input placeholder="User Name" type="text" id="name" value={name} onChange={handleChange}/>
                <br/><br/>
                <button type="submit">Click</button>
            </form>
        </div>
    )
}
export default ControlFarm;