import React, { useState } from 'react'
import { useParams , useHistory } from 'react-router-dom';

export default function AdminProductDetails({productData,setProductData}) {

    const {id}=useParams();
  const newData=productData.find((el) => el.id == id);

  const [formdata,setFormdata]=useState({
    title:newData.title,
    desc:newData.description,
    img:newData.image,
    price:newData.price
  })

  function handleDelete(id){
    setProductData(
        productData.filter((el)=>el.id !==id)
    )
  }

  function handleChange(e){
    const {name,value}=e.target;
    setFormdata(prev=>(
        {...prev,[name]:value}
    ))
  }
const history = useHistory();

  function handleSave(){
    const updateValue={
        ...formdata,
          title: formdata.title,
    description: formdata.desc,
    image: formdata.img,
    price: formdata.price
    }

      const updatedProducts = productData.map((el) => {

    if (el.id == id) {
      return updateValue;
    }

    return el;
  });

  setProductData(updatedProducts);
    history.push('/');
  }

  return (
    <div>
        <h3>
            <label htmlFor='title'>Title</label>
        </h3>
        <input type='text' className='form-control' name='title' id='title' value={formdata.title} onChange={handleChange}/>

         <h3>
            <label htmlFor='desc'>Description</label>
        </h3>
        <input type='text' className='form-control' name='desc' id='desc' value={formdata.desc} onChange={handleChange}/>

        <h3>
            <label htmlFor='img'>Image</label>
        </h3>
        <input type='text' className='form-control' name='img' id='img' value={formdata.img} onChange={handleChange}/>

        <h3>
            <label htmlFor='price'>Price</label>
        </h3>
        <input type='text' className='form-control' id='price' name='price' value={formdata.price} onChange={handleChange}/>

        <button onClick={handleSave}>Save</button>
        <button onClick={()=>handleDelete(newData.id)}>Delete</button>
        
    </div>
  )
}
