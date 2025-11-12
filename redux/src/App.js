import './App.css';
// import {Store} from './oldRedux/Store';
import Counter from './components/Counter';
import { Provider } from 'react-redux';
import { store } from './store/ReduxStore';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <Counter/>
      </Provider>
    </div>
  );
}

export default App;
