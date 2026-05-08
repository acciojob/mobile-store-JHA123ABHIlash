import React from 'react'
import { useParams,Link } from 'react-router-dom'
export default function ProductDetails({productData}) {

  const {id}=useParams();
  const Data=productData.find((el) => el.id == id);
  return (
    <div>
      <div>
        <img src={Data.image}/>
      </div>
      <p>{Data.title}</p>
      <p>{Data.description}</p>
      <p>Price: {Data.price}</p>
      <Link to='/' className='btn'>
        Back
      </Link>
    </div>
  )
}
