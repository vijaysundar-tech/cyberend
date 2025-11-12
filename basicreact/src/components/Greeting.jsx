import React from "react";

// function Greeting(props){
//     return(
//         <div>
//             <h1>my name is :{props.name}</h1>
//         </div>
//     )
// }

function Greeting({/*name = "rahul",*/name,user,newArr=[]}){
    return(
        <div>
            <h1>my name is :{name}</h1>
            <h1>my location is {user.location}</h1>
            <h1>my region is {user.region}</h1>
            <ul>
                {
                    newArr.map((item,index) => (
                        <li key={index}>{item}</li>
                    ))
                }
            </ul>
        </div>
    )
}

export default Greeting;