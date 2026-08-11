import { useEffect, useState } from "react";

import "../App.css";
import { getProducts } from "../api/products";
import { Link } from "react-router-dom";
import Layout from "./UI/Layout";
import Card from "./UI/Card";
import Heading from "./UI/Heading";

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
      <Heading level={1}>E-Commerce Store!</Heading>

      <p className="my-2 text-zinc-400 text-center">
        Browse our collection of products.
      </p>

      <Heading level={3}>List of Items:</Heading>

      <Link
        to={"/products/create"}
        className="bg-green-600 hover:bg-green-700 shadow-sm px-4 py-2.5 rounded-lg font-medium text-white m m"
      >
        Create
      </Link>

      <ul className="space-y-4 mt-4">
        {products.map((product) => (
          <li key={product.id}>
            <Card className="items-center gap-6 grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto]">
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
