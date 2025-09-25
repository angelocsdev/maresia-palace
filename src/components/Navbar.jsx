import React, { useState, useEffect } from 'react';
import './Navbar.css';
import imagem from '../../public/logo.png'

const Navbar = () => {

  return (
    <nav className={`navbar`}>
      <div className="logo"><img style={{ width: '45px', padding: '5px'}} src={ imagem } alt="logo" />Maresia Palace</div>
      <ul className={`menu`}>
        <li><a href="#reservation">Faça sua reserva</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;
