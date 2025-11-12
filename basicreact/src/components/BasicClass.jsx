import React, { Component } from "react";
class BasicClass extends Component
{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return(
            <div>
                <h1>This is a class Component</h1>
                <h1>my name is : {this.props.name}</h1>
                <h1>my age is : {this.props.age}</h1>
            </div>
        )
    }
}
export default BasicClass;

export class HelperComponent extends Component
{
    render()
    {
        return(
            <div>
                <h1>this is the helper class Component</h1>
            </div>
        )
    }
}
