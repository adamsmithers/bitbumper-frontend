import NavBar from "./components/NavBar";
import Providers from "./pages/Providers";
import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Rebroadcast from "./pages/Rebroadcast";
import Home from "./pages/Home";
import Register from "./pages/Register";

export default function App(){
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/rebroadcast" element={<Rebroadcast/>}/>
        <Route path="/providers" element={<Providers/>}/>
      </Routes>
    </>
  );
}
