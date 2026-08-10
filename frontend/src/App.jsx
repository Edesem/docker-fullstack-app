import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [products, setProducts] = useState([])

  const link = 'http://127.0.0.1:8000/api/v1/products/'

  useEffect(() => {
    fetch(link)
      .then(res => res.json())
      .then(data => setProducts(data.results))
      .catch(err => console.error('Oops!', err));
  }, []);

  return (
    <div>
      <h1>E-Commerce Store!</h1>

      <h2>List of Items:</h2>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <button
            onClick={() => {
              fetch(link + product.id, {
                method: 'PATCH'
              })
            }}>
              View
            </button>

            <strong>{product.name}</strong>: {product.description}
          </li>

        ))}
      </ul>
    </div>
  )
}

export default App
