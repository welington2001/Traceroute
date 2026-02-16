import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container about-container">
                <div className="about-content">
                    <h2 className="section-title">Sobre a Traceroute</h2>
                    <p className="about-text">
                        Somos uma equipe dedicada de profissionais de TI apaixonados por conectividade.
                        Com anos de experiência em engenharia de redes e otimização Wi-Fi,
                        ajudamos empresas e residências a alcançar experiências digitais perfeitas.
                    </p>



                    <div className="contact-cta">
                        <h3>Pronto para otimizar sua rede?</h3>
                        <p className="contact-text">
                            Inicie nosso survey interativo para obter uma avaliação personalizada das suas necessidades.
                        </p>
                        <button
                            className="btn btn-primary btn-large"
                            onClick={() => document.getElementById('survey').scrollIntoView({ behavior: 'smooth' })}
                        >
                            Iniciar Verificação
                        </button>
                    </div>
                </div>
                <div className="about-stats">
                    <div className="stat-card">
                        <span className="stat-number">500+</span>
                        <span className="stat-label">Projetos Concluídos</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">99%</span>
                        <span className="stat-label">Satisfação do Cliente</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-number">24/7</span>
                        <span className="stat-label">Suporte Disponível</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
