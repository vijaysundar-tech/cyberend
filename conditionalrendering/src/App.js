import logo from './logo.svg';
import './App.css';
import LoginButton, { HideMessage } from './components/LoginButton';

function App() {
  return (
    <div className="App">
      <LoginButton/>
      <HideMessage/>
    </div>
  );
}

export default App;
