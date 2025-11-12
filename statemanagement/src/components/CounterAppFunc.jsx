import React, { useState } from "react";
function CounterAppFunc()
{
    let [count,setCount] = useState(0);
    function handleIncrement()
    {
        setCount(count+1);
        setCount((prev)=>prev+1);
    }
    return(
        <div>
            <h1>Functional Counter App</h1>
            <h1>Count:{count}</h1>
            <button onClick={handleIncrement}>Increment</button>
        </div>
    )
}
export default CounterAppFunc;