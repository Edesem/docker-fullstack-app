const link = 'http://localhost:8000/api/v1/products/'

export async function getProducts() {
    const response = await fetch(link)
    return response.json()
}

export async function getProduct(id) {
    const response = await fetch(link + id + '/')
    return response.json()
}

export async function createProduct(product) {
    const response = await fetch(link + 'new', {
        method: 'POST',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
    });

    return response.json()
}

export async function updateProduct(id, product) {
    const response = await fetch(link + id + '/', {
        method: 'PATCH',
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
    });

    return response.json()
}

export async function deleteProduct(id) {
    const response = await fetch(link + id, {
        method: 'DELETE',
    });
}

export async function getProductStats(id) {
    const response = await fetch(link + `${id}/stats`)
    return response.json()
}








