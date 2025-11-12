import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import { decrement, increment, reset } from '../oldRedux/Action';

export default function Counter() {
    let count =useSelector((state)=>state.count);
    let dispatch = useDispatch();
    return (
        <div>
            <h1>Counter App</h1>
            <h2>count:{count}</h2>
            {/* <button onClick={()=>dispatch(increment())}>Increment</button>
            <button onClick={()=>dispatch(decrement())}>Decrement</button>
            <button onClick={()=>dispatch(reset())}>Reset</button> */}
            <button onClick={()=>dispatch(Increment())}>Increment</button>
            <button onClick={()=>dispatch(Decrement())}>Decrement</button>
            <button onClick={()=>dispatch(Reset())}>Reset</button>
        </div>
    )
}
