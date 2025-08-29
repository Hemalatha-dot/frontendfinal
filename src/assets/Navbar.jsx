import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import React, { useContext } from 'react'
import { StoreContext } from '../StoreContext';
import { useNavigate } from 'react-router-dom';


// import setShowlogin from "Home.jsx"

const Header = ({setShowlogin}) => {
    const {url,setToken,token}=useContext(StoreContext);
    const Navigate = useNavigate();
    const logout=()=>{
        localStorage.removeItem("token");
        setToken("");
        Navigate("/");
    }
  return (
     <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">User Registration</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/register">Register</Nav.Link>
            <Nav.Link href="/login" onClick={()=>setShowlogin(true)}>Login</Nav.Link>
            {token?<Nav.Link href="/cart">Cart</Nav.Link>:"unable to find"}
           
            <Nav.Link href="#" onClick={()=>logout()}>Logout</Nav.Link>
            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Header
