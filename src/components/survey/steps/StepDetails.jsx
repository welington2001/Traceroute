import React from 'react';
import './StepDetails.css';

const StepDetails = ({ formData, onChange, onSubmit }) => {
    return (
        <div className="step-details">
            <h3 className="step-title">Detalhes Finais</h3>
            <p className="step-subtitle">Para onde devemos enviar seu plano de otimização?</p>

            <div className="form-group">
                <label htmlFor="name">Nome Completo</label>
                <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => onChange('name', e.target.value)}
                    placeholder="João Silva"
                    className="form-input"
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Endereço de E-mail</label>
                <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => onChange('email', e.target.value)}
                    placeholder="joao@exemplo.com"
                    className="form-input"
                />
            </div>

            <div className="form-group">
                <label htmlFor="comments">Observações Adicionais (Opcional)</label>
                <textarea
                    id="comments"
                    rows="4"
                    value={formData.comments || ''}
                    onChange={(e) => onChange('comments', e.target.value)}
                    placeholder="Algum requisito específico ou problema..."
                    className="form-input"
                ></textarea>
            </div>
        </div>
    );
};

export default StepDetails;
