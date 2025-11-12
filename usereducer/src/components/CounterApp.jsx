import React, { useReducer } from "react";
import '../style/counter.css';
//step-2 -> initialize the state value
const intitialState ={
    count:0
}

//create reducer function
function reducer(state,action)
{
    switch(action.type)
    {
        case 'increment':
        return {count:state.count+1}
        
        case 'decrement':
        return {count:state.count-1}

        case 'reset':
        return {count:0}

        default:
            return state;
    }
}

function CounterApp()
{
    //step-1 -> define useReducer
    let [state,dispatch] = useReducer(reducer, intitialState);
    return(
        <div className="container">
            <h1 className="heading">Counter App</h1>
            <div>
                <h2>Count:{state.count}</h2>
            </div>
            <div>
                <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
                <button onClick={()=>dispatch({type:'decrement'})}>Drecrement</button>
                <button onClick={()=>dispatch({type:'reset'})}>Reset</button>
            </div>
        </div>
    )
}
export default CounterApp;