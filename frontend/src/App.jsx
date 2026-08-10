import { useEffect, useState } from 'react'
import { getProduct, getProducts } from './api/products';
import { Routes, Route } from 'react-router-dom';
import ProductsList from './components/ProductsList';
import ProductView from './components/ProductView'

import './App.css'

function App() {

  return (
    <Routes>
      <Route path="" element={<ProductsList />} />
      <Route path="/products" element={<ProductsList />} />
      <Route path="/products/:id" element={<ProductView />} />
    </Routes>
  )
}


export default App
