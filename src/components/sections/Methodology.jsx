import React from 'react';
import './Methodology.css';

const Methodology = () => {
    const steps = [
        {
            id: 1,
            title: "Análise Inicial",
            description: "Entendemos seus desafios, analisamos a planta baixa e identificamos os gargalos da rede atual.",
            icon: "🔍"
        },
        {
            id: 2,
            title: "Planejamento",
            description: "Desenvolvemos um projeto técnico detalhado, com mapas de calor preditivos e escolha de hardware.",
            icon: "📐"
        },
        {
            id: 3,
            title: "Execução",
            description: "Implementação física e lógica da rede seguindo as melhores práticas e padrões da indústria.",
            icon: "⚙️"
        },
        {
            id: 4,
            title: "Otimização",
            description: "Ajuste fino de canais, potências e roaming para garantir performance máxima e estabilidade.",
            icon: "🚀"
        }
    ];

    return (
        <section id="methodology" className="methodology">
            <div className="container">
                <h2 className="section-title text-center">Como Trabalhamos</h2>
                <p className="section-subtitle text-center">Nossa metodologia comprovada para resultados excepcionais.</p>

                <div className="timeline">
                    {steps.map((step, index) => (
                        <div key={step.id} className="timeline-item">
                            <div className="timeline-content">
                                <div className="step-number">0{step.id}</div>
                                <div className="step-icon">{step.icon}</div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-description">{step.description}</p>
                            </div>
                            {index < steps.length - 1 && <div className="timeline-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Methodology;
