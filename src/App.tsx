 
import {  Routes } from 'react-router-dom'
 
import './App.css'
import { Route } from 'react-router-dom'
import Home from './assets/pages/Home'
import ProductVarient from './assets/pages/ProductVarient'
import SingleProduct from './assets/pages/Singleproduct'
 
 
 

function App() { 
  return (
    <>
      <Routes>
        <Route path='/'element={<Home></Home>}/>
        <Route path='/varient'element={<ProductVarient/>}/>
        <Route path='/product/:id'element={<SingleProduct/>}/>
        
        
         
      </Routes>
         
    </>
  )
}

export default App
