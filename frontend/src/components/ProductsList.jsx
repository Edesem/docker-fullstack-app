import { useEffect, useState } from 'react'

import '../App.css'
import { getProduct, getProducts } from '../api/products';

function ProductsList() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    async function loadProducts() {
      const data = await getProducts()
      setProducts(data.results)
    }

    loadProducts()
  }, []);

  return (
    <div className='p-6 bg-sky-950 rounded-lg shadow'>
      <h1>E-Commerce Store!</h1>

      <button className='ml-4 bg-green-500 rounded-md p-1'
        onClick={() => {
          fetch(link + 'new', {
            method: 'POST'
          })
        }}
      >
        <span className='text-white'>Create</span>
      </button>

      <h2>List of Items:</h2>
      <ul>
        {products.map(product => (
          <li key={product.id} className='grid grid-cols-[180px_1fr_auto] items-center gap-4 text-left pb-4'>
            <strong>{product.name}</strong>
            <span className='ml-2'>{product.description}</span>

            <button className='ml-4 bg-gray-400 rounded-md p-1 '
              onClick={async () => {
                await getProduct(product.id)
              }}>
              <span className='text-black'>View</span>
            </button>
          </li>

        ))}
      </ul>
    </div >
  )
}

export default ProductsList
