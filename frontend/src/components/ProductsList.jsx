import { useEffect, useState } from 'react'

import '../App.css'
import { getProduct, getProducts } from '../api/products';
import { Link } from 'react-router-dom';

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
    <div className='min-h-screen bg-zinc-900 px-4 py-10'>
      <div className='mx-auto max-w-5xl'>

        <h1 className='text-4xl font-bold tracking-tight text-zinc-100'>
          E-Commerce Store!
        </h1>

        <p className='mt-2 text-zinc-400'>
          Browse our collection of products.
        </p>

        <button className='rounded-lg bg-green-600 px-4 py-2 font-medium text-white shadow-sm hover:bg-green-700'
          onClick={() => {
            fetch(link + 'new', {
              method: 'POST'
            })
          }}
        >
          <span className='text-white'>Create</span>
        </button>

        <h2 className='mt-10 text-2xl font-semibold tracking-tight text-zinc-200'>
          List of Items:
        </h2>

        <ul className='mt-4 space-y-4'>
          {products.map(product => (
            <li
              key={product.id}
              className='flex items-center justify-between gap-6 rounded-xl bg-zinc-800 p-5 shadow-sm ring-1 ring-zinc-700'
            >
              <div className='min-w-0'>
                <h3 className='text-lg font-semibold text-zinc-100'>
                  {product.name}
                </h3>

                <p className='mt-1 text-zinc-400'>
                  {product.description}
                </p>
              </div>

              <Link
                to={`/products/${product.id}`}
                className='shrink-0 rounded-lg bg-zinc-700 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-600'>
                  View
              </Link>

            </li>

          ))}
        </ul>
      </div>

    </div >
  )
}

export default ProductsList
