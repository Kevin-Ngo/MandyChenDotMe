import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Styling from "./views/Styling";
import DigitalMarketing from "./views/DigitalMarketing";
import Contact from "./views/Contact";
import About from "./views/About";

function App() {
  return (
    <div className="container mx-auto">
      <Router>
        <div className="md:grid md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-2">
            <nav className="md:sticky md:top-1/10">
              <img
                className="relative md:left-20 md:md:w-64"
                src={require("./public/images/stamp.png")}
              ></img>
              <ul className="">
                <li>
                  <Link to="/">styling</Link>
                </li>
                <li>
                  <Link to="/digital-marketing">digital marketing</Link>
                </li>
                <li>
                  <Link to="/contact">contact</Link>
                </li>
                <li>
                  <Link to="/about">about</Link>
                </li>
              </ul>
            </nav>
          </div>

          <div class="md:col-span-10 z-50">
            <Routes>
              <Route path="/" element={<Styling />}></Route>
              <Route
                path="/digital-marketing"
                element={<DigitalMarketing />}
              ></Route>
              <Route path="/contact" element={<Contact />}></Route>
              <Route path="/about" element={<About />}></Route>
            </Routes>
          </div>
        </div>
      </Router>
    </div>
  );
}

export default App;
