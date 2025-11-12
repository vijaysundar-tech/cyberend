// Logic for Reducer function

// Step - 1 InitialState

let InitialState = {
    count:0
}

// Step -2 Create Counter Reducer (Logic for counter)
const CounterReducer = (state=InitialState,action)=>{
    switch(action.type){
        case "increment":
            return {count:state.count+1};
        case "decrement":
            return {count:state.count-1};
        case "reset":
            return {count:0};
        default:
            return state;
    }
}

export default CounterReducer;