import './App.css';
import Greeting from './components/Greetings';
import User from './components/User';

function App() {
  return (
    <>
      <div className="card">
        <Greeting message="Hello React" />
        <User name="Sitt Hmue Eain" />
      </div>
    </>
  );
}

export default App;
