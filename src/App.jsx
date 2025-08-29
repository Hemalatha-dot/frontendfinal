import { useState } from 'react'
// import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route,Routes } from 'react-router-dom'
import Register from './assets/Register'
import Login from './assets/Login'
import Cart from './assets/Cart'
import Header from './assets/Navbar'
import 'bootstrap/dist/css/bootstrap.min.css'
import Home from './assets/Home'
function App() {
 

  return (
    <>
   
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/register' element={<Register/>}/>
       <Route path='/login' element={<Login/>}/>
        <Route path='/cart' element={<Cart/>}/>
    </Routes>

    </>
  )
}

export default App
