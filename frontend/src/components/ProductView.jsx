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

function ProductView({ product }) {
    

    return (
        <div>
            <h2>{product.name}</h2>

            <p>{product.description}</p>
            <p>${product.price}</p>
            <p>Created at {product.created}</p>
            <p>Photo: {product.photo}</p>
        </div>
    )
}

export default ProductView