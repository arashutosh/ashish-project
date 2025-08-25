import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { nextStep, prevStep, saveTemporaryData, resetForm } from '../store/formSlice';
import './Navigation.css';

const Navigation = () => {
    const dispatch = useDispatch();
    const { currentStep, totalSteps, data, isLoading } = useSelector((state) => state.form);

    const handleNext = async () => {
        // Save current step data before moving to next step
        const currentStepData = {
            currentStep,
            data
        };

        try {
            await dispatch(saveTemporaryData(currentStepData));
            dispatch(nextStep());
        } catch (error) {
            console.error('Failed to save data before moving to next step:', error);
            // Still allow navigation even if save fails
            dispatch(nextStep());
        }
    };

    const handlePrev = () => {
        dispatch(prevStep());
    };

    const handleSaveAsDraft = async () => {
        const currentStepData = {
            currentStep,
            data
        };

        try {
            await dispatch(saveTemporaryData(currentStepData));
        } catch (error) {
            console.error('Failed to save as draft:', error);
        }
    };

    const handleCancel = () => {
        // Could add confirmation dialog here
        dispatch(resetForm());
    };

    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                return (
                    data.agentName &&
                    data.category
                );
            case 2:
                return (
                    data.model
                );
            case 3:
                return true; // Training data is optional
            case 4:
                return (
                    data.agentName &&
                    data.category &&
                    data.model
                );
            default:
                return false;
        }
    };

    return (
        <div className="navigation">
            <div className="navigation-content">
                <div className="nav-left">
                    <button
                        onClick={handleCancel}
                        className="nav-btn nav-btn-cancel"
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                </div>

                <div className="nav-center">
                    <span className="step-indicator">
                        Step {currentStep} of {totalSteps}
                    </span>
                </div>

                <div className="nav-right">
                    <button
                        onClick={handleSaveAsDraft}
                        className="nav-btn nav-btn-draft"
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <span className="spinner-small"></span>
                                Saving...
                            </>
                        ) : (
                            'Save As Draft'
                        )}
                    </button>

                    {currentStep < totalSteps ? (
                        <button
                            onClick={handleNext}
                            className="nav-btn nav-btn-primary"
                            disabled={!isStepValid() || isLoading}
                        >
                            Next
                            <svg
                                className="nav-icon"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    ) : (
                        <button
                            onClick={handlePrev}
                            className="nav-btn nav-btn-secondary"
                            disabled={isLoading}
                        >
                            <svg
                                className="nav-icon"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                            Back
                        </button>
                    )}
                </div>
            </div>

            {!isStepValid() && currentStep < totalSteps && (
                <div className="validation-hint">
                    <p>Please complete all required fields to proceed to the next step.</p>
                </div>
            )}
        </div>
    );
};

export default Navigation;
