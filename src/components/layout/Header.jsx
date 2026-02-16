import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <span className="logo-text">Traceroute</span>
                    <span className="logo-dot">.</span>
                </div>
                <nav className="nav">
                    <ul className="nav-list">
                        <li><a href="#services" className="nav-link">Serviços</a></li>
                        <li><a href="#about" className="nav-link">Sobre</a></li>
                        <li><a href="#contact" className="nav-link btn-primary">Fale Conosco</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
