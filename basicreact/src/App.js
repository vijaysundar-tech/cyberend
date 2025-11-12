import logo from './logo.svg';
import './App.css';
// import Myclass, { HelperComponent } from './components/BasicClass';
// import BasicFunction from './components/BasicFunction';
// import Greeting from './components/Greeting';
import Counter from './components/Counter';

function App() {
  let obj=
  {
    location: "delhi",
    region:"India"
  }
  let obj1=
  {
    location: "goa",
    region:"Pakistan"
  }
  let arr = [1,2,34,4];
  return (
    <div className="App">
      {/* <Myclass name="vijay" age='18' />
      <Myclass name="thilak" age="17"/>
      <HelperComponent/>
      <BasicFunction/> */}
      {/* <Greeting name="vijay" user={obj} newArr={arr}/>
      <Greeting name="vetri" user={obj1} newArr={arr}/> */}

      <Counter/>
    </div>
  );
}

export default App;
