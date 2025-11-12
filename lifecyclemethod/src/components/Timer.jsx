import React, { Component } from 'react';

export default class Timer extends Component {
  constructor(props)
  {
    super(props);
    this.state ={time:0};
  }
  //   Component Mount
  componentDidMount(){
    console.log("Component is Mounted");
    this.timerId = setInterval(()=>{this.setState((prev)=>({time:prev.time+1}))},1000);
  }
  // Unmount Component 
  componentWillUnmount(){
    console.log("Unmount the component");
    clearInterval(this.timerId);
  }
//   Logic to reset Timer
  resetTimer =()=>{
    this.setState({time:0});
  }   

  render() {
    return (
      <div>
        <h1>Timer app</h1>
        <h2>Time:{this.state.time}</h2>
        <button onClick={this.resetTimer}>Reset</button>
      </div>
    )
  }
}