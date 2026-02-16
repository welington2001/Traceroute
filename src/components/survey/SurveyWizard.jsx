import React, { useState } from 'react';
import './SurveyWizard.css';

import StepEnvironment from './steps/StepEnvironment';
import StepUpload from './steps/StepUpload';
import StepScale from './steps/StepScale';
import StepStatus from './steps/StepStatus';
import StepDetails from './steps/StepDetails';

const SurveyWizard = () => {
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

    const handleSubmit = () => {
        console.log('Survey Submitted:', formData);
        setIsSubmitted(true);
        // Here you would typically send data to backend
    };

    if (isSubmitted) {
        return (
            <section id="survey" className="survey-section">
                <div className="container">
                    <div className="wizard-container text-center">
                        <div className="success-icon">🎉</div>
                        <h2 className="section-title">Obrigado!</h2>
                        <p className="step-subtitle">Recebemos os dados do seu survey e sua planta. Nossa equipe analisará seus requisitos e entrará em contato em breve.</p>
                        <button className="btn btn-primary" onClick={() => setIsSubmitted(false)}>Iniciar Novo Survey</button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="survey" className="survey-section">
            <div className="container">
                <h2 className="section-title text-center">Survey de Otimização de Rede</h2>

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
                            {currentStep === totalSteps ? 'Enviar Survey' : 'Próximo Passo'}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SurveyWizard;
