import Layout from "./UI/Layout";
import Heading from "./UI/Heading";
import Input from "./UI/Input";
import { useState, useEffect } from "react";
import { updateProduct } from "../api/products";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import { getProduct } from "../api/products";

function ProductUpdate() {
  const { id } = useParams();
  const [productName, setProductName] = useState(null);
  const [productDescription, setProductDescription] = useState(null);
  const [productPrice, setProductPrice] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    async function loadProduct() {
      const data = await getProduct(id);
      console.log(data);
      setProductName(data.name);
      setProductDescription(data.description);
      setProductPrice(Number(data.price));
    }

    loadProduct();
  }, [id]);

  const onSubmit = (event) => {
    event.preventDefault();

    updateProduct(id, {
      id: Number(id),
      name: productName,
      description: productDescription,
      price: productPrice,
      current_price: Number(productPrice)
    });

    navigate("/");
  };

  return (
    <Layout>
      <Heading className={"mb-2"}>Update Product</Heading>

      <form onSubmit={onSubmit}>
        <Input
          type={"text"}
          name={"name"}
          value={productName ?? ""}
          onChange={(e) => setProductName(event.target.value)}
          placeholder={"Enter Name"}
        />

        <Input
          type={"text"}
          name={"description"}
          value={productDescription ?? ""}
          onChange={(e) => setProductDescription(event.target.value)}
          placeholder={"Enter a Description"}
        />

        <Input
          type={"number"}
          name={"price"}
          value={productPrice ?? 0}
          onChange={(e) => setProductPrice(event.target.value)}
          placeholder={"Enter a Number"}
        />

        <div className="flex justify-center items-center pt-5">
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 shadow-sm px-4 py-2.5 rounded-lg font-medium text-white"
          >
            Submit
          </button>
        </div>
      </form>
    </Layout>
  );
}

export default ProductUpdate;
