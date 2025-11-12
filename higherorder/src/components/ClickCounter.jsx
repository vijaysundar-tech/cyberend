import React from "react";
import WithCounter from "../HOC/withCounter";

function ClickCounter({count,handleIncrement})
{
    return(
        <div>
            <h1>Click Counter App</h1>
            <h2>Count:{count}</h2>
            <button onClick={handleIncrement}>Increment</button>
        </div>
    )
}
export default WithCounter(ClickCounter);
