
import React, { useState } from "react";
import './../styles/App.css';
import {Switch,Route,NavLink} from 'react-router-dom';
import ProductList from "./ProductList";
import ProductDetails from "./ProductDetails";
import AdminPanel from "./AdminPanel";
import AdminProductDetails from "./AdminProductDetails";
import data from "./data";

const App = () => {

  const [productData,setProductData]=useState(data);

  return (
    <div>
        {/* Do not remove the main div */}
        <nav>
          <ul>
          <li>
           <NavLink to='/'>Home</NavLink>
          </li>
          <li> <NavLink to='/admin'>Admin</NavLink></li>
        </ul>
        </nav>
        
        <Switch>
          <Route exact path='/'>
          <ProductList productData={productData}/>
          </Route>
          <Route path='/products/:id'>
            <ProductDetails productData={productData}/>
          </Route>
          
          <Route path='/admin/products/:id'>
            <AdminProductDetails productData={productData} setProductData={setProductData}/>
          </Route>
          <Route path='/admin'>
            <AdminPanel productData={productData}/>
          </Route>
        </Switch>
    </div>
  )
}

export default App
