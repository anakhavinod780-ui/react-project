import "./App.css";

import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {Link} from "react-router-dom";


import Home from './Navbar/Home';
import About from './Navbar/About';
import Admission from './Navbar/Admission';
import Academics from './Navbar/Academics';
import Placements from './Navbar/Placements';
import Contact from "./Navbar/Contact";
import Login from './Navbar/Login';
import PlacementApply from "./Navbar/PlacementApply";
import Event from "./Navbar/Event";
import English from "./Department/B.A/English";
import Journalism from "./Department/B.A/Journalism";
import Economics from "./Department/B.A/Economics";
import History from "./Department/B.A/History";
import Psychology from "./Department/B.A/Psychology";
import Computerscience from "./Department/B.sc/Computerscience";
import Mathematics from "./Department/B.sc/Mathematics";
import Physics from "./Department/B.sc/Physics";
import Chemistry from "./Department/B.sc/Chemistry";
import Computerapplications from "./Department/B.com/Computerapplications";
import Finance from "./Department/B.com/Finance";
import Taxation from "./Department/B.com/Taxation";
import BBA from "./Department/BBA";
import BCA from "./Department/BCA";
import Footer from './Navbar/Footer';

function App() {
 
  return (
    <div>
     <nav className="navbar">
  <Link to="/">Home</Link> 
  {" | "}
  <Link to="/about">About</Link> 
  {" | "}
  <Link to="/admission">Admission</Link>
   {" | "}
     
  <li className="dropdown">
  <button className="dropbtn">
    Academics
  </button>

  <div className="dropdown-content">

    <div className="submenu">
      <span>Department ▸</span>
  

      <div className="submenu-content">

        <div className="submenu">
          <span>B.A. ▸</span>

          <div className="submenu-content">
            <Link to="/english">English</Link>
            <Link to="/journalism">Journalism</Link>
            <Link to="/economics">Economics</Link>
            <Link to="/history">History</Link>
            <Link to="/psychology">Psychology</Link>
          </div>
        </div>

        <div className="submenu">
          <span>B.Sc. ▸</span>

          <div className="submenu-content">
            <Link to="/computerscience">Computer Science</Link>
            <Link to="/maths">Mathematics</Link>
            <Link to="/physics">Physics</Link>
            <Link to="/chemistry">Chemistry</Link>
          </div>
        </div>

        <div className="submenu">
          <span>B.Com ▸</span>

          <div className="submenu-content">
            <Link to="/finance">Finance</Link>
            <Link to="/computerapplications">Computer Applications</Link>
            <Link to="/taxation">Taxation</Link>
          </div>
        </div>

        <Link to="/bba">BBA</Link>
        <Link to="/bca">BCA</Link>

      </div>
    </div>

  </div>
</li>
   {" | "}
  <Link to="/event">Event</Link>
   {" | "}
  <Link to="/placements">Placements</Link> 
  {" | "}
  <Link to="/contact">Contact</Link> 
  {" | "}
  <Link to="/login">Login</Link>
</nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/Academics" element={<Academics />} />
        <Route path="/placements" element={<Placements />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/placement-apply" element={<PlacementApply />} />
        <Route path="/event" element={<Event />} />
        <Route path="/login" element={<Login />} />
        <Route path="/english"element={<English />}/>
        <Route path="/journalism" element={<Journalism />} />
        <Route path="/economics" element={<Economics />} />
        <Route path="/history" element={<History />} />
        <Route path="/psychology" element={<Psychology />}/>
        <Route path="/computerscience" element={<Computerscience/>}/>
        <Route path="/maths" element={<Mathematics />}/>
        <Route path="/physics" element={<Physics />}/>
        <Route path="/chemistry" element={<Chemistry />}/>
        <Route path="/computerapplications" element={<Computerapplications />}/>
        <Route path="/finance" element={<Finance />} />
        <Route path="/taxation" element={<Taxation />} />
        <Route path="/bba" element={<BBA />}/>
        <Route path="/bca" element={<BCA />}/>
      </Routes>

      <Footer />
    </div>
  );
}
export default App;
