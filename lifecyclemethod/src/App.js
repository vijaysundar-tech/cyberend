import React, { Component } from  "react";
// import LifeCycle from "./component/LifeCycle";
// import Timer from "./component/Timer";
import UseEffectMethod from "./components/UseEffectMethod";

class App extends Component{
  constructor(){
    super();
    this.state={
      show:true
    }
  }
  toggle=()=>{
    this.setState((prev)=>({show:!prev.show}))
  }
  render(){
    return(
      <div>
        {/* {this.state.show&&<LifeCycle/>}
        {this.state.show&&<Timer/>} */}
        
        {this.state.show&&<UseEffectMethod/>}
        <button onClick={this.toggle}>
          {this.state.show?"unmount":"mount"}
        </button>
      </div>
    );
  }
}
export default App;

// useContext