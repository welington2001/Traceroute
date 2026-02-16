import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Otimize Suas <br />
                        <span className="text-accent">Rotas de Rede</span>
                    </h1>
                    <p className="hero-subtitle">
                        Consultoria de TI e Soluções Wi-Fi Premium. Garantimos que seus dados trafeguem pelo melhor caminho.
                    </p>
                    <div className="hero-actions">
                        <button
                            className="btn hero-btn-primary"
                            onClick={() => document.getElementById('survey').scrollIntoView({ behavior: 'smooth' })}
                        >
                            Iniciar Survey
                        </button>
                        <button className="btn hero-btn-secondary">Saiba Mais</button>
                    </div>
                </div>
                <div className="hero-visual">
                    {/* Abstract network visualization can go here - placeholder for now */}
                    <div className="network-grid"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
