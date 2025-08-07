import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Contract from "./contractpage/Contract.jsx";
import About from "./About/About.jsx";
import Conform from "./Conform/ConformHome.jsx";
import Status from "./StatusChecker/Status.jsx";
import CostEst from "./CostEstim/CostEstHome.jsx";
import Buildtrack from "./Buildtrack/Buildtrack.jsx";
import Login from "./Login/Login.jsx";
import Signup from "./Signup/Signup.jsx";
import Admin from "./Admin/Admin.jsx";
import "./App.css";
import Home from './Home.jsx'
const App = () => (
  <Router>
    <Routes>
      <Route path="" element={<Home />} />
      <Route path="/contract" element={<Contract/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/buildtrack" element={<Buildtrack/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/signup" element={<Signup/>}/>
      <Route path="/costest" element={<CostEst/>}/>
      <Route path="/conform" element={<Conform/>}/>
      <Route path="/status" element={<Status/>}/>
      <Route path="/admin" element={<Admin/>}/>
    </Routes>
  </Router>
);

export default App;