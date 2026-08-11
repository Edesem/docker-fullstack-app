import { Navigate, useNavigate, useParams } from "react-router-dom";
import { deleteProduct, getProduct, updateProduct } from "../api/products";
import { useState, useEffect } from "react";
import Layout from "./UI/Layout";
import Card from "./UI/Card";
import Heading from "./UI/Heading";

function ProductView() {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    async function loadProduct() {
      const data = await getProduct(id);
      console.log(data);
      setProduct(data);
    }

    loadProduct();
  }, []);

  const onDelete = () => {
    deleteProduct(id);
    navigate("/");
  };

  const onUpdate = () => {
    navigate(`/products/${id}/update`);
  };

  return (
    <Layout>
      <Heading level={1}>{product.name}</Heading>

      <p className="my-2 text-zinc-400 text-center">{product.description}</p>

      <Card>
        <p className="font-semibold text-zinc-100 text-lg">
          Price: ${product.price}
        </p>

        <img
          src={product.photo}
          alt={product.name}
          className="mt-6 rounded-lg w-full max-h-96 object-cover"
        />

        <div className="flex justify-center gap-3 mt-5">
          <button
            onClick={onDelete}
            className="bg-red-600 hover:bg-red-700 shadow-sm px-4 py-2.5 rounded-lg font-medium text-white"
          >
            Delete
          </button>

          <button
            onClick={onUpdate}
            className="bg-zinc-600 hover:bg-zinc-700 shadow-sm px-4 py-2.5 rounded-lg font-medium text-white"
          >
            Update
          </button>
        </div>
      </Card>
    </Layout>
  );
}

export default ProductView;
