import { useEffect, useState } from "react";
import { getProduct, getProducts } from "./api/products";
import { Routes, Route } from "react-router-dom";
import ProductList from "./components/ProductList";
import ProductView from "./components/ProductView";
import ProductCreate from "./components/ProductCreate";

import "./App.css";

function App() {
  return (
    <Routes>
      <Route path="" element={<ProductList />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/products/:id" element={<ProductView />} />
      <Route path="/products/create" element={<ProductCreate />} />
    </Routes>
  );
}

export default App;
