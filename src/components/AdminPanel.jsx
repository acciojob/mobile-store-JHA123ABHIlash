import React from 'react'
import {Link} from 'react-router-dom'
export default function AdminPanel({productData}) {
  return (
    <div>
      {productData.map((el)=>(
        <Link key={el.id} to={`/admin/products/${el.id}`}><div>
          <img src={el.image}></img>
          <p>{el.title}</p>
        </div>
        </Link>
      ))}
    </div>
  )
}
