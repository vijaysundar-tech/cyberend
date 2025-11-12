import React, { useEffect, useState } from 'react';

export default function UseEffectMethod()
{
    useEffect(()=>{
        console.log("Componet is Mount");
        return ()=>{
            console.log("Component unmount")
        }
    },[])
    let [count,setCount] = useState(0);
    const Increase =()=>{
        setCount(count+1);
    }
    return(
        <div>
            <h1>UseEffect Method</h1>   
            <h1>Count:{count}</h1>
            <button onClick={Increase}>Increase</button>
        </div>
    );
}