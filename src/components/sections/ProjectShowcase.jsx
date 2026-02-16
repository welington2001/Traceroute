import React, { useState } from 'react';
import './ProjectShowcase.css';

const ProjectShowcase = () => {
    const [activeView, setActiveView] = useState('after');

    return (
        <section className="project-showcase">
            <div className="container">
                <h2 className="section-title text-center">Resultados Reais</h2>
                <p className="section-subtitle text-center">Veja a transformação na qualidade do sinal após nossa intervenção.</p>

                <div className="showcase-container">
                    <div className="showcase-controls">
                        <button
                            className={`control-btn ${activeView === 'before' ? 'active' : ''}`}
                            onClick={() => setActiveView('before')}
                        >
                            Antes (Sinal Fraco)
                        </button>
                        <button
                            className={`control-btn ${activeView === 'after' ? 'active' : ''}`}
                            onClick={() => setActiveView('after')}
                        >
                            Depois (Otimizado)
                        </button>
                    </div>

                    <div className="showcase-display">
                        <div className={`showcase-image ${activeView === 'before' ? 'visible' : ''}`}>
                            <img src="/heatmap-before.png" alt="Mapa de calor Wi-Fi antes da otimização" />
                            <div className="image-label label-bad">Cobertura Irregular</div>
                        </div>
                        <div className={`showcase-image ${activeView === 'after' ? 'visible' : ''}`}>
                            <img src="/heatmap-after.png" alt="Mapa de calor Wi-Fi depois da otimização" />
                            <div className="image-label label-good">Cobertura Otimizada</div>
                        </div>
                    </div>

                    <div className="showcase-stats">
                        <div className="stat-item">
                            <span className="stat-value">+300%</span>
                            <span className="stat-title">Velocidade Média</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">0</span>
                            <span className="stat-title">Zonas Mortas</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">-40ms</span>
                            <span className="stat-title">Latência</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProjectShowcase;
