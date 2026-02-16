import React from 'react';
import './StepScale.css';

const StepScale = ({ squareFootage, userCount, onChange }) => {
    return (
        <div className="step-scale">
            <h3 className="step-title">Escala da Implantação</h3>
            <p className="step-subtitle">Conte-nos sobre o tamanho e densidade da rede.</p>

            <div className="scale-control">
                <div className="scale-label">
                    <span>Metragem Quadrada</span>
                    <span className="scale-value">{squareFootage} m²</span>
                </div>
                <input
                    type="range"
                    min="50"
                    max="5000"
                    step="50"
                    value={squareFootage}
                    onChange={(e) => onChange('squareFootage', parseInt(e.target.value))}
                    className="scale-slider"
                />
                <div className="scale-range">
                    <span>50 m²</span>
                    <span>5000+ m²</span>
                </div>
            </div>

            <div className="scale-control">
                <div className="scale-label">
                    <span>Usuários / Dispositivos Esperados</span>
                    <span className="scale-value">{userCount}</span>
                </div>
                <input
                    type="range"
                    min="1"
                    max="500"
                    step="5"
                    value={userCount}
                    onChange={(e) => onChange('userCount', parseInt(e.target.value))}
                    className="scale-slider"
                />
                <div className="scale-range">
                    <span>1</span>
                    <span>500+</span>
                </div>
            </div>
        </div>
    );
};

export default StepScale;
