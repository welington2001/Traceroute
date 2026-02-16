import React from 'react';
import './StepStatus.css';

const StepStatus = ({ selectedIssues, onToggle }) => {
    const issuesList = [
        { id: 'low_signal', label: 'Sinal Fraco / Zonas Mortas', icon: '📶' },
        { id: 'slow_speed', label: 'Internet Lenta', icon: '🐌' },
        { id: 'drops', label: 'Desconexões Frequentes', icon: '❌' },
        { id: 'high_latency', label: 'Lag / Alta Latência', icon: '🎮' },
        { id: 'security', label: 'Preocupações de Segurança', icon: '🔒' },
        { id: 'new_setup', label: 'Nova Instalação', icon: '✨' }
    ];

    return (
        <div className="step-status">
            <h3 className="step-title">Status Atual</h3>
            <p className="step-subtitle">Selecione todos os problemas que você está enfrentando.</p>

            <div className="issues-grid">
                {issuesList.map(issue => (
                    <div
                        key={issue.id}
                        className={`issue-card ${selectedIssues.includes(issue.id) ? 'selected' : ''}`}
                        onClick={() => onToggle(issue.id)}
                    >
                        <div className="issue-icon">{issue.icon}</div>
                        <span className="issue-label">{issue.label}</span>
                        <div className="checkbox-indicator"></div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default StepStatus;
