import logo from './logo.svg';
import './App.css';
import User from "./components/User.jsx"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Data from './components/Data';
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<User />} />
        <Route path="/data" element={<Data />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
