import logo from './logo.svg';
import './App.css';
// import { UserProvider } from "./context/UserContext";
import Login from "./components/Login";
import Profile from "./components/Profile";
import { UserProvider } from './context/UserContext';

function App() {
  return (
    <div className="App">
      <UserProvider>
        <Login/>
        <Profile/>
      </UserProvider>
        
      
    </div>
  );
}

export default App;
