import { Routes, Route } from 'react-router-dom';
import Home from "../assets/component/home.jsx";
import Login from "../assets/component/login.jsx";

export default function Routelink(){
    return(
        <div>
           <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
           </Routes>
        </div>
    )
}