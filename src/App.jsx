import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// import { useState, useEffect } from 'react';
import Header from './layout/Header';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Motor from './pages/Motor';
import Footer from './layout/Footer';
import ProductList from './components/Productlist';
import ProductDetail from './pages/ProductDetail';

function App() {
  return (
    <BrowserRouter>
    <Header/>
      <Routes>
        {/* <Route path='/' element={<Header />}> */}
          <Route path='/' element={<Home />} />
          <Route path='product' element={<ProductList/>} />
          <Route path='about' element={<About />} />
          <Route path='contact' element={<Contact />} />
          <Route path='productDetail/:id' element={<ProductDetail />} />

        {/* </Route> */}  
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App