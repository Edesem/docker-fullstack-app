/*
    id = int
    created = date time
    name = string
    description = string
    price = float
    sale_start = date time
    sale_end = date time
    photo = image

*/

import { useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { useState, useEffect } from "react";
import Layout from "./UI/Layout";
import Card from "./UI/Card";

function ProductView() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    async function loadProduct() {
      const data = await getProduct(id);
      console.log(data);
      setProduct(data);
    }

    loadProduct();
  }, []);

  return (
    <Layout>
      <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
        {product.name}
      </h1>

      <p className="my-2 text-zinc-400">{product.description}</p>

      <Card>
        <p className="text-lg font-semibold text-zinc-100">
          Price: ${product.price}
        </p>

        <img
          src={product.photo}
          alt={product.name}
          className="mt-6 max-h-96 w-full rounded-lg object-cover"
        />
      </Card>
    </Layout>
  );
}

export default ProductView;
