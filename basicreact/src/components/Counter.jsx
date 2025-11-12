import React, { useState } from "react";
function Counter()
{
    // let count=0;
    let [count,setCount] = useState(0);
    function handleClick()
    {
        setCount(count+1);
        console.log('Count value:',count);
    }
    function decrement()
    {
        setCount(count-1);
    }  
    return(
        <div>
            <h1>Counter app</h1>
            <h3>Count: {count}</h3>
            <button onClick={handleClick}>Increase count</button>
            <button onClick={decrement}>Decrease count</button>
        </div>
    )
}
export default Counter;