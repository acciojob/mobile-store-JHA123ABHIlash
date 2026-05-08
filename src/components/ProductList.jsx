import React from 'react'
import { Link } from 'react-router-dom'

export default function ProductList({productData}) {
    
  return (
    <div>
        {productData.map((el)=>(
            <div key={el.id}>
                <div>
                    <img src={el.image}/>
                </div>
                <Link to={`/products/${el.id}`}><p>{el.title}</p></Link>
                <Link to={`/products/${el.id}`}><p>Price {el.price}</p></Link>
                <Link to={`/products/${el.id}`}><button>Buy</button></Link>
            </div>

        ))}
    </div>
  )
}
