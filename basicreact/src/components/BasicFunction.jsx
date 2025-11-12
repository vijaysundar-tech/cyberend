import React from "react";
function BasicFunction()
{
    let a = 10;
    let arr = [10,20,30,40];
    let obj = 
    {
        name:"vijay",
        age:18,
        isMale:true
    }
    return(
        <div>
            <h1>this is the fuctional Component</h1>
            <h1>the value of a is : {a}</h1>
            <h1>the value of arr is : {arr[1]}</h1>
            <h2>the value of obj is : {obj.name}</h2>
            <h1>array list</h1>
            <ul>
                {
                    arr.map((item,index)=>(
                        <li key={index}>{item}</li>
                    ))
                }
            </ul>
            <h1>list of object</h1>
            <ul>
                {
                    Object.keys(obj).map((key)=>(
                        <li key={key}>{obj[key]}</li>
                    ))
                }
            </ul>
        </div>
    )
}
export default BasicFunction;