import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import College from './pages/College';
import NavBar from './components/NavBar';
import Student from './pages/Student';
import Details from './pages/Details';
import Department from './pages/Department';
import Login from './pages/Login';

let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home"))
let name = React.lazy(()=>import("./pages/Home")) 
function App() {
  return (
    <div className="App">
      <h1>this is my app component</h1>
      <NavBar/>
      <Routes>
        <Route path='/ login' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/college' element={<College/>}>
            <Route path='student' element={<Student/>}/>
            <Route path='details' element={<Details/>}/>
            <Route path='department' element={<Department/>}/>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
