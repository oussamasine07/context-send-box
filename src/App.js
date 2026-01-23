
import { RouterProvider as Router } from "react-router-dom"

import './App.css';
import { routes } from "./routes";

function App() {
  return (
    <div className="App min-h-screen bg-gray-100 text-gray-800 font-sans">
      <Router router={routes} />
    </div>
  );
}

export default App;
