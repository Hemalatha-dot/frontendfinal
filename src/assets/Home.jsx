import React from 'react'
import Header from './Navbar'
import { useState } from 'react'
import Login from './Login'

const Home = () => {
    const [showLogin,setShowlogin]=useState(false);
  return (
    <div>
        <Header setShowlogin={setShowlogin}/>
        {showLogin?<Login setShowlogin={setShowlogin}/>:<></>}

        
      
    </div>
  )
}

export default Home
