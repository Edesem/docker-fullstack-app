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

import { useParams } from "react-router-dom"
import { getProduct } from "../api/products"
import { useState, useEffect } from "react";

function ProductView() {
    const { id } = useParams()
    const [product, setProduct] = useState({})

    useEffect(() => {
        async function loadProduct() {
            const data = await getProduct(id)
            console.log(data)
            setProduct(data)
        }

        loadProduct()
    }, []);

    return (
        <div className="mx-auto max-w-4xl rounded-xl bg-gray-900 p-8 shadow-lg">
            <h1>{product.name}</h1>
            <h2>{product.description}</h2>

            <div className="text-left pl-5">
                <p>${product.price}</p>
                <p>Created at {product.created}</p>
                <img src={product.photo} alt="" />
            </div>
        </div>
    )
}

export default ProductView