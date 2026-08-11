import { useParams } from "react-router-dom";
import { getProduct } from "../api/products";
import { useState, useEffect } from "react";
import Layout from "./UI/Layout";
import Card from "./UI/Card";
import Heading from "./UI/Heading";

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
      <Heading level={1}>{product.name}</Heading>

      <p className="my-2 text-zinc-400">{product.description}</p>

      <Card>
        <p className="font-semibold text-zinc-100 text-lg">
          Price: ${product.price}
        </p>

        <img
          src={product.photo}
          alt={product.name}
          className="mt-6 rounded-lg w-full max-h-96 object-cover"
        />
      </Card>
    </Layout>
  );
}

export default ProductView;
