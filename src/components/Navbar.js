import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
//Inicio, Características y Ver DEMO

function NavbarPrincipal() {
    return (
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
            <img src='/assets/images/logo.png' style={{width:'50px'}}></img>
          <Navbar.Brand href="#home">PC Andes</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Inicio</Nav.Link>
              <Nav.Link href="#link">Características</Nav.Link>
              <Nav.Link href="#link">DEMO</Nav.Link>
              
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    );
  }
  
  export default NavbarPrincipal;

