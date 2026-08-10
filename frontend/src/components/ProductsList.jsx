import { useEffect, useState } from "react";

import "../App.css";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";
import Layout from "./UI/Layout";
import Card from "./UI/Card";

function ProductsList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts();
      setProducts(data.results);
    }

    loadProducts();
  }, []);

  return (
    <Layout>
      <h1 className="font-bold text-zinc-100 text-4xl tracking-tight">
        E-Commerce Store!
      </h1>

      <p className="my-2 text-zinc-400">Browse our collection of products.</p>

      <button
        className="bg-green-600 hover:bg-green-700 shadow-sm px-4 py-2 rounded-lg font-medium text-white"
        onClick={() => {
          fetch(link + "new", {
            method: "POST",
          });
        }}
      >
        <span className="text-white">Create</span>
      </button>

      <h2 className="my-4 font-semibold text-zinc-200 text-2xl tracking-tight">
        List of Items:
      </h2>

      <ul className="space-y-4 mt-4">
        {products.map((product) => (
          <li key={product.id}>
            <Card className="flex justify-between items-center gap-6">
              <h3 className="font-semibold text-zinc-100 text-lg">
                {product.name}
              </h3>

              <p className="mt-1 text-zinc-400 truncate">
                {product.description}
              </p>

              <Link
                to={`/products/${product.id}`}
                className="bg-zinc-700 hover:bg-zinc-600 px-4 py-2 rounded-lg font-medium text-white text-sm shrink-0"
              >
                View
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </Layout>
  );
}

export default ProductsList;
