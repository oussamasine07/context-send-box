
import './App.css';
import Home from './components/pages/Home';
import Navbar from './components/partials/Navbar';

function App() {
  return (
    <div className="App min-h-screen bg-gray-100 text-gray-800 font-sans">
      <Navbar />
      <Home />
    </div>
  );
}

export default App;
