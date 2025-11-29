import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Topbar from "./components/Navbar";
import Dashboard from "./Pages/Dasboard";
import Card from "./components/Card";
import Modal from "./components/Modal";
import Button from "./components/Button";
import Home from "./Pages/Home/Home";

function App() {
  return (
    <Router>
      <div className="flex bg-[#e8f1f5] min-h-screen ">

        

        <div className="flex-1 ">
          <Topbar/>

          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/dashboard" element={<Dashboard/>} >
            <Route path="card" element={<Card/>} />
            <Route path="modal" element={<Modal/>} />
            <Route path="button" element={<Button/>} />

              
            </Route>
       
          </Routes>

        </div>

      </div>
    </Router>
  );
}

export default App;
