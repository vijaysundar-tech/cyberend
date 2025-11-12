import React, { Component } from 'react'

export default class LifeCycle extends Component {
    constructor(props){
        super(props);
        this.state = {count:0};
    }
    // Component created
    componentDidMount(){
        console.log("Component is created");
    }
    // Component Update
    componentDidUpdate(prevProps,prevState){
        console.log(`my prev value is ${prevState.count} amd my current value ${this.state.count}`)
    }
    // Component Unmount
    componentWillUnmount(){
        console.log("component is unmount")
    }
    // Logic for increment
    Increase=()=>{
        this.setState((prev)=>({count:prev.count+1}));
    }

    render(){
        return (
        <div>
            <h1>Life Cycle Methods</h1>
            <h2>Count : {this.state.count}</h2>
            <button onClick={this.Increase}>Increase</button>
        </div>
        )
    }
}