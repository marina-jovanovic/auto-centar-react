import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Content from './components/Content';
import About from './components/About';
import Actions from './components/Actions';
import Info from './components/Info';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Content />} />
          <Route path="/ponuda" element={<Content />} />
          <Route path="/akcije" element={<Actions />} />
          <Route path="/o-nama" element={<About />} />
          <Route path="/informacije" element={<Info />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}
export default App;