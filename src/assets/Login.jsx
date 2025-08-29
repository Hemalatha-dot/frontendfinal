import React, { useContext } from 'react'
import { useState } from 'react';
import { useEffect } from 'react';
import { StoreContext } from '../StoreContext';
import axios from "axios";
import Navbar from "./Navbar.jsx"

const Login = ({setShowlogin}) => {
 const [currState,setCurrstate]=useState("Sign Up");
 const {url,setToken,token}=useContext(StoreContext)
 const [data,setData]=useState({
    name:"",
    email:"",
    password:""
 })
 const onChangeHandler=(e)=>{
    const name=e.target.name;
    const value=e.target.value;
    setData(data=>({...data,[name]:value}))
 }
async function onLogin(e){
    e.preventDefault();
    console.log("form submitted");
    let newurl=url;
    if (currState==="Login"){
        newurl=newurl+"/api/login/loginuser"
    }
    else{
         newurl=newurl+"/api/register/userRegister"
    }
    const resp= await axios.post(newurl,data);
    if(resp.data.success){
        setToken(resp.data.token);
        localStorage.setItem("token",resp.data.token);
        // setShowlogin(false)
    }
    else{
        alert(resp.data.message)
    }
 }
 useEffect(()=>{
    console.log(data)
 },[data])
  return (
    <div>
        <Navbar/>
     <form onSubmit={onLogin} action="" className='login-popup-container'>
    {currState==='Login'?<h2>Login Form</h2>:<h2>Signup Form</h2>}
    {currState==='Login'?<></>:
    <input type="text" placeholder='Your name' name='name' value={data.name} onChange={onChangeHandler} required/>}
    <br></br><br></br>
    <input type ="email" name="email" id="email" placeholder='your email' value={data.email} onChange={onChangeHandler} required/>
    <br></br><br></br>
    <input type ="password" name="password" id="password" placeholder='your password' value={data.password} onChange={onChangeHandler}  required/>
       <br></br><br/>
       <button type='submit'>{currState==='Sign Up'? "Create Account":"Login"}</button>
       <br></br><br/>
       {currState==="Login"? <p>Create a new account?
        <span onClick={()=>setCurrstate("Sign Up")}>click here</span>
       </p>:<span>Already have an account?<p
         onClick={()=>setCurrstate("Login")}>Login here</p></span>}
         </form>
    </div>
  )
}

export default Login


