import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h2 className="section-title">Vamos Conversar?</h2>
                        <p className="contact-description">
                            Sua rede é a espinha dorsal do seu negócio. Não deixe que problemas de conectividade atrapalhem seu crescimento.
                            Fale com nossos especialistas hoje mesmo.
                        </p>

                        <div className="info-items">
                            <div className="info-item">
                                <span className="info-icon">📧</span>
                                <div>
                                    <h4>Email</h4>
                                    <p>contato@traceroute.com.br</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📱</span>
                                <div>
                                    <h4>WhatsApp / Telefone</h4>
                                    <p>(11) 99999-9999</p>
                                </div>
                            </div>
                            <div className="info-item">
                                <span className="info-icon">📍</span>
                                <div>
                                    <h4>Localização</h4>
                                    <p>São Paulo, SP - Atendimento Nacional</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form">
                        <h3 className="form-title">Envie uma mensagem</h3>
                        <div className="form-group">
                            <label htmlFor="name">Nome</label>
                            <input type="text" id="name" placeholder="Seu nome" className="form-input" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="seu@email.com" className="form-input" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Mensagem</label>
                            <textarea id="message" rows="5" placeholder="Como podemos ajudar?" className="form-input"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">Enviar Mensagem</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
