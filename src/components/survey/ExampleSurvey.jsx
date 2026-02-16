import React, { useState } from 'react';
import './ExampleSurvey.css';

import StepEnvironment from './steps/StepEnvironment';
import StepUpload from './steps/StepUpload';
import StepScale from './steps/StepScale';
import StepStatus from './steps/StepStatus';
import StepDetails from './steps/StepDetails';

const ExampleSurvey = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        environment: '',
        floorPlan: null,
        squareFootage: 100,
        userCount: 10,
        issues: [],
        contact: { name: '', email: '', comments: '' }
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Demo Data for "Auto-fill"
    const demoData = {
        environment: 'office',
        squareFootage: 250,
        userCount: 45,
        issues: ['slow_speed', 'drops'],
        contact: { name: 'Empresa Exemplo Ltda', email: 'contato@exemplo.com', comments: 'Interesse em redundância de link.' }
    };

    const totalSteps = 5;

    const handleNext = () => {
        if (currentStep < totalSteps) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const updateFormData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const updateContactData = (field, value) => {
        setFormData(prev => ({
            ...prev,
            contact: { ...prev.contact, [field]: value }
        }));
    };

    const toggleIssue = (issueId) => {
        setFormData(prev => {
            const issues = prev.issues.includes(issueId)
                ? prev.issues.filter(id => id !== issueId)
                : [...prev.issues, issueId];
            return { ...prev, issues };
        });
    };

    const loadDemoData = () => {
        setFormData(prev => ({ ...prev, ...demoData }));
        setCurrentStep(5); // Jump to end to show result
    };

    const handleSubmit = () => {
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <section id="survey" className="survey-section demo-mode">
                <div className="container">
                    <div className="wizard-container text-center">
                        <div className="success-icon">📊</div>
                        <h2 className="section-title">Exemplo de Relatório</h2>
                        <p className="step-subtitle">Em uma situação real, receberíamos os seguintes dados para análise:</p>

                        <div className="demo-report">
                            <p><strong>Ambiente:</strong> Escritório / Empresa</p>
                            <p><strong>Área:</strong> {formData.squareFootage}m² com {formData.userCount} usuários</p>
                            <p><strong>Problemas:</strong> {formData.issues.length ? 'Lentidão, Quedas' : 'Nenhum selecionado'}</p>
                            <p><strong>Status:</strong> Aguardando Análise do Especialista</p>
                        </div>

                        <button className="btn btn-primary" onClick={() => { setIsSubmitted(false); setCurrentStep(1); setFormData({ ...formData, environment: '' }); }}>Reiniciar Demonstração</button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="survey" className="survey-section demo-mode">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title text-center">Demonstração do Survey</h2>
                    <p className="section-subtitle text-center">Experimente como coletamos dados para otimização.</p>
                    <button className="btn-text" onClick={loadDemoData}>Preencher com Dados Exemplo</button>
                </div>

                <div className="wizard-container">
                    {/* Progress Bar */}
                    <div className="wizard-progress">
                        {[1, 2, 3, 4, 5].map(step => (
                            <div
                                key={step}
                                className={`progress-step ${step <= currentStep ? 'active' : ''}`}
                                onClick={() => step < currentStep && setCurrentStep(step)} // Allow clicking back
                            >
                                <div className="step-indicator">{step}</div>
                                <span className="step-label">
                                    {step === 1 && 'Contexto'}
                                    {step === 2 && 'Planta'}
                                    {step === 3 && 'Escala'}
                                    {step === 4 && 'Status'}
                                    {step === 5 && 'Fim'}
                                </span>
                            </div>
                        ))}
                        <div className="progress-line" style={{ '--progress': `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}></div>
                    </div>

                    {/* Step Content */}
                    <div className="wizard-content">
                        {currentStep === 1 && (
                            <StepEnvironment
                                selected={formData.environment}
                                onSelect={(val) => updateFormData('environment', val)}
                            />
                        )}
                        {currentStep === 2 && (
                            <StepUpload
                                file={formData.floorPlan}
                                onUpload={(file) => updateFormData('floorPlan', file)}
                                onClear={() => updateFormData('floorPlan', null)}
                            />
                        )}
                        {currentStep === 3 && (
                            <StepScale
                                squareFootage={formData.squareFootage}
                                userCount={formData.userCount}
                                onChange={updateFormData}
                            />
                        )}
                        {currentStep === 4 && (
                            <StepStatus
                                selectedIssues={formData.issues}
                                onToggle={toggleIssue}
                            />
                        )}
                        {currentStep === 5 && (
                            <StepDetails
                                formData={formData.contact}
                                onChange={updateContactData}
                            />
                        )}
                    </div>

                    {/* Navigation */}
                    <div className="wizard-actions">
                        <button
                            className="btn btn-secondary"
                            onClick={handleBack}
                            disabled={currentStep === 1}
                        >
                            Voltar
                        </button>
                        <button
                            className="btn btn-primary"
                            onClick={handleNext}
                            disabled={currentStep === 1 && !formData.environment}
                        >
                            {currentStep === totalSteps ? 'Gerar Exemplo' : 'Próximo Passo'}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ExampleSurvey;
