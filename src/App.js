// import logo from './logo.svg';
import './App.css';
import Navbar from './Component/Navbar';
import { Route, Routes } from 'react-router-dom';
import Home from './iplComponent/Home';
import History from './iplComponent/History';
import Register from './iplComponent/Register';
import Teams from './iplComponent/Teams';


// export const UserContext= React.createContext()
// export const AddressContext=React.createContext()

function App() {
  return (
    <>
    <Navbar/>
    <Routes>
       <Route path="/" element={<Home />} />j
       
        <Route path="/teams" element={<Teams />} />
        <Route path="/history" element={<History />} />
        <Route path="/register" element={<Register />} />
    </Routes><br/>
    </>
  );
}

export default App;


