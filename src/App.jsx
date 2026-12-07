import { BrowserRouter as Router, Routes, Route } from "react-router";

import "./App.css";

import Homepage from "./Page/HomePage";
import About from "./Component/About";
import Contact from "./Component/Contact";
import Services from "./Component/Services";
import Products from "./Component/Products";





function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Homepage />} />
         <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/products" element={<Products />} />
       
       
      </Routes>
    </Router>
  );
}

export default App;
