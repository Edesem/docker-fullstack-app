import Layout from "./UI/Layout";
import Heading from "./UI/Heading";
import Input from "./UI/Input";
import { useState } from "react";
import { createProduct } from "../api/products";
import { useNavigate } from "react-router-dom";

function ProductCreate() {
  const [productName, setProductName] = useState();
  const [productDescription, setProductDescription] = useState();
  const [productPrice, setProductPrice] = useState();

  const navigate = useNavigate();

  const onSubmit = (event) => {
    event.preventDefault();
    console.log("test");

    createProduct({
      name: productName,
      description: productDescription,
      price: Number(productPrice),
      sale_start: null,
      sale_end: null,
      photo: null,
      warranty: null,
    });

    navigate("/");
  };

  return (
    <Layout>
      <Heading>Create a New Product</Heading>

      <p className="my-2 text-zinc-400">Here is some text</p>

      <form onSubmit={onSubmit}>
        <Input
          type={"text"}
          name={"name"}
          onChange={(e) => setProductName(event.target.value)}
          placeholder={"Enter Name"}
        />

        <Input
          type={"text"}
          name={"description"}
          onChange={(e) => setProductDescription(event.target.value)}
          placeholder={"Enter a Description"}
        />

        <Input
          type={"number"}
          name={"price"}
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

export default ProductCreate;
