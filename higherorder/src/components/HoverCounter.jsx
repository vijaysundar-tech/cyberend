import React from "react";
import WithCounter from "../HOC/withCounter";
function HoverCounter({count,handleIncrement})
{
    return(
        <div>
            <h1>Click Counter App</h1>
            <h2>Count:{count=97}</h2>
            <button onMouseOver={handleIncrement}>Increment</button>
        </div>
    )
}
export default WithCounter(HoverCounter);
