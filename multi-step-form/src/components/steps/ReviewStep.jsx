import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormData, saveFinalData, resetForm } from '../../store/formSlice';
import './StepStyles.css';

const ChatSettingsStep = () => {
    const dispatch = useDispatch();
    const { data, isLoading, finalSaveStatus, error } = useSelector((state) => state.form);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleInputChange = (field, value) => {
        dispatch(updateFormData({ [field]: value }));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        try {
            await dispatch(saveFinalData(data)).unwrap();
            // Reset form after successful submission
            setTimeout(() => {
                dispatch(resetForm());
                setIsSubmitting(false);
            }, 2000);
        } catch (error) {
            console.error('Failed to submit form:', error);
            setIsSubmitting(false);
        }
    };

    const isFormValid = () => {
        return (
            data.agentName &&
            data.category &&
            data.model
        );
    };

    if (finalSaveStatus === 'success') {
        return (
            <div className="form-step">
                <div className="success-message">
                    <div className="success-icon">
                        <svg viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <h2>Agent Created Successfully!</h2>
                    <p>Your AI agent has been configured and is ready to use.</p>
                    <div className="success-actions">
                        <button
                            onClick={() => dispatch(resetForm())}
                            className="btn btn-secondary"
                        >
                            Create Another Agent
                        </button>
                        <button className="btn btn-primary">
                            Execute Agent
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="form-step">
            <div className="step-header">
                <h2>Chat Settings</h2>
                <p>Configure chat settings and guardrails for your AI agent.</p>
            </div>

            <div className="chat-container">
                <div className="welcome-section">
                    <h3 className="welcome-title">Welcome message</h3>
                    <p className="welcome-description">
                        Set up a message that the agent will always send at the beginning of a task. Your agent will use this in its context.
                    </p>
                    <input
                        type="text"
                        value={data.welcomeMessage}
                        onChange={(e) => handleInputChange('welcomeMessage', e.target.value)}
                        placeholder="Ask me a question"
                        className="form-input"
                    />

                    <div className="features-grid">
                        {[
                            { key: 'citations', label: 'Citations' },
                            { key: 'toolCitations', label: 'Tool Citations' },
                            { key: 'uploadFile', label: 'Upload file' },
                            { key: 'followUpSuggestions', label: 'Follow up Suggestions' },
                            { key: 'voiceConfiguration', label: 'Voice Configuration' }
                        ].map((feature) => (
                            <label key={feature.key} className="feature-item">
                                <div className="feature-icon-container">
                                    <div className={`feature-checkbox ${data[feature.key] ? 'active' : ''}`}>
                                        {data[feature.key] && (
                                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>
                                </div>
                                <span className="feature-text">{feature.label}</span>
                                <input
                                    type="checkbox"
                                    checked={data[feature.key]}
                                    onChange={(e) => handleInputChange(feature.key, e.target.checked)}
                                    className="sr-only"
                                />
                            </label>
                        ))}
                    </div>
                </div>

                <div className="guardrails-section">
                    <h3 className="welcome-title">Guardrails Config</h3>
                    <p className="welcome-description">
                        Validators serve as fundamental components within Guardrails, designed specifically to validate various aspects of an LLM workflow. Their primary function is to act as a barrier, ensuring that end-users.
                    </p>
                    <div className="upload-area">
                        <div className="upload-content">
                            <svg className="upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                            </svg>
                            <p className="upload-text">No Configure Added</p>
                        </div>
                    </div>
                </div>

                {/* Agent Summary Review */}
                <div className="review-section">
                    <h3>Agent Summary</h3>
                    <div className="review-grid">
                        <div className="review-item">
                            <span className="review-label">Agent Name:</span>
                            <span className="review-value">{data.agentName}</span>
                        </div>
                        <div className="review-item">
                            <span className="review-label">Category:</span>
                            <span className="review-value">{data.category || 'Not selected'}</span>
                        </div>
                        <div className="review-item">
                            <span className="review-label">Model:</span>
                            <span className="review-value">{data.model}</span>
                        </div>
                        <div className="review-item">
                            <span className="review-label">Knowledge Base:</span>
                            <span className="review-value">{data.knowledgeBase || 'Not selected'}</span>
                        </div>
                        <div className="review-item">
                            <span className="review-label">Selected Tools:</span>
                            <span className="review-value">
                                {data.selectedTools.length > 0
                                    ? data.selectedTools.map(tool => tool.name).join(', ')
                                    : 'None selected'
                                }
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {error && (
                <div className="error-message">
                    <p>Error: {error}</p>
                </div>
            )}

            {!isFormValid() && (
                <div className="validation-warning">
                    <p>⚠ Please complete all required fields before submitting.</p>
                </div>
            )}

            <div className="submit-section">
                <button
                    onClick={handleSubmit}
                    className="btn btn-primary btn-large"
                    disabled={!isFormValid() || isLoading || isSubmitting}
                >
                    {isSubmitting ? (
                        <>
                            <span className="spinner"></span>
                            Creating Agent...
                        </>
                    ) : (
                        'Submit'
                    )}
                </button>
            </div>
        </div>
    );
};

export default ChatSettingsStep;
