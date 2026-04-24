import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./marketing/pages/home/HomePage";
import BaguiwearFooter from "./marketing/components/Footer";
import Header from "./marketing/components/Header";
import BaguiwearAbout from "./marketing/pages/BaguiwearAbout";
import BaguiwearLookbook from "./marketing/pages/BaguiwearLookbook";
import BaguiwearFAQ from "./marketing/pages/home/BaguiwearFAQ";
import BaguiwearContactoExclusivo from "./marketing/pages/BaguiwearContactoExclusivo";
import TiendaHome from "./marketing/pages/tienda/TiendaHome";
import BaguiwearAdmin from "./admin/BaguiwearAdmin";
import BaguiwearCart from "./marketing/components/BaguiwearCart";


function App() {
  const [currentPage, setCurrentPage] = useState("/");

  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/Sobrenosotros" element={<BaguiwearAbout setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/LookBook" element={<BaguiwearLookbook setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/FAQ" element={<BaguiwearFAQ setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/Contacto" element={<BaguiwearContactoExclusivo setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/Tienda" element={<TiendaHome setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/admin" element={<BaguiwearAdmin setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <main className="flex-grow">
          <Routes>
            <Route path="/carrito" element={<BaguiwearCart setCurrentPage={setCurrentPage} />} />
          </Routes>
        </main>

        <BaguiwearFooter />
      </div>
    </Router>
  );
}

export default App;

