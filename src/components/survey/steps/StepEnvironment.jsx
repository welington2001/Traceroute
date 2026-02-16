import React from 'react';
import './StepEnvironment.css';

const StepEnvironment = ({ selected, onSelect }) => {
    const options = [
        { id: 'home', label: 'Casa / Apartamento', icon: '🏠' },
        { id: 'office', label: 'Escritório / Empresa', icon: '🏢' },
        { id: 'industrial', label: 'Indústria / Galpão', icon: '🏭' },
        { id: 'outdoor', label: 'Externo / Evento', icon: '🌳' }
    ];

    return (
        <div className="step-environment">
            <h3 className="step-title">Selecione o Tipo de Ambiente</h3>
            <p className="step-subtitle">Onde você precisa de Wi-Fi otimizado?</p>

            <div className="environment-grid">
                {options.map(option => (
                    <div
                        key={option.id}
                        className={`environment-card ${selected === option.id ? 'selected' : ''}`}
                        onClick={() => onSelect(option.id)}
                    >
                        <div className="env-icon">{option.icon}</div>
                        <span className="env-label">{option.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StepEnvironment;
