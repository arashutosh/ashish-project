import React from 'react';
import { useSelector } from 'react-redux';
import './Breadcrumbs.css';

const Breadcrumbs = () => {
    const { currentStep, totalSteps } = useSelector((state) => state.form);

    const steps = [
        { id: 1, title: 'Basic Info', description: 'Agent details' },
        { id: 2, title: 'Add Source Data', description: 'Tools & Model' },
        { id: 3, title: 'Training Data', description: 'Knowledge & Instructions' },
        { id: 4, title: 'Chat Setting', description: 'Configure & Submit' },
    ];

    return (
        <div className="breadcrumbs">
            <div className="breadcrumbs-container">
                {steps.map((step, index) => (
                    <div key={step.id} className="breadcrumb-item">
                        <div className="breadcrumb-step">
                            <div
                                className={`step-circle ${currentStep === step.id
                                    ? 'active'
                                    : currentStep > step.id
                                        ? 'completed'
                                        : 'pending'
                                    }`}
                            >
                                {currentStep > step.id ? (
                                    <svg
                                        className="check-icon"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                ) : (
                                    <span className="step-number">{step.id}</span>
                                )}
                            </div>
                            <div className="step-content">
                                <div className="step-title">{step.title}</div>
                                <div className="step-description">{step.description}</div>
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div
                                className={`step-connector ${currentStep > step.id ? 'completed' : 'pending'
                                    }`}
                            />
                        )}
                    </div>
                ))}
            </div>
            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                />
            </div>
        </div>
    );
};

export default Breadcrumbs;
