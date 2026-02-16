import React from 'react';
import './Services.css';

const Services = () => {
    const services = [
        {
            id: 1,
            title: "Planejamento Wi-Fi & Heatmaps",
            description: "Surveys completos e mapas de calor para eliminar zonas mortas e otimizar a cobertura.",
            icon: "📡"
        },
        {
            id: 2,
            title: "Infraestrutura de Rede",
            description: "Cabeamento estruturado robusto e soluções de switching para navegação de alta performance.",
            icon: "🔌"
        },
        {
            id: 3,
            title: "Consultoria de TI",
            description: "Planejamento tecnológico estratégico para alinhar sua infraestrutura aos objetivos do negócio.",
            icon: "💼"
        }
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <h2 className="section-title text-center">Nossa Expertise</h2>
                <div className="services-grid">
                    {services.map(service => (
                        <div key={service.id} className="service-card">
                            <div className="service-icon">{service.icon}</div>
                            <h3 className="service-title">{service.title}</h3>
                            <p className="service-description">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
