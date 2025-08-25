import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormData, saveTemporaryData, setKnowledgeBase } from '../../store/formSlice';
import CustomDropdown from '../CustomDropdown';
import './StepStyles.css';

const TrainingDataStep = () => {
    const dispatch = useDispatch();
    const { data, serverData, loading, isLoading, tempSaveStatus } = useSelector((state) => state.form);

    const handleInputChange = (field, value) => {
        dispatch(updateFormData({ [field]: value }));
    };

    // Load knowledge base data
    useEffect(() => {
        const fetchKnowledgeBase = async () => {
            try {
                const response = await fetch('/server/knowledgebase.json');
                if (response.ok) {
                    const knowledgeData = await response.json();
                    dispatch(setKnowledgeBase(knowledgeData));
                } else {
                    throw new Error('Failed to fetch knowledge base');
                }
            } catch (error) {
                console.error('Error fetching knowledge base:', error);
                // Fallback data
                dispatch(setKnowledgeBase([
                    { name: 'Copilot' },
                    { name: 'SimpleAI' },
                    { name: 'InsightFirst' },
                    { name: 'DataMind' }
                ]));
            }
        };

        fetchKnowledgeBase();
    }, [dispatch]);

    // Auto-save on input change with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (data.knowledgeBase || data.instruction) {
                const currentFormData = {
                    currentStep: 3,
                    data
                };
                dispatch(saveTemporaryData(currentFormData));
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [data.knowledgeBase, data.instruction, data, dispatch]);

    return (
        <div className="form-step">
            <div className="step-header">
                <h2>Training Data</h2>
                <p>Configure the knowledge base and instructions for your AI agent.</p>
            </div>

            <div className="training-container">
                <div className="section-group">
                    <label className="section-title">Knowledge Base</label>
                    <p className="section-description">
                        Select the Knowledge Base that the agent will use to access and process information for generating responses.
                    </p>
                    <CustomDropdown
                        options={serverData.knowledgeBase}
                        value={data.knowledgeBase}
                        onChange={(value) => handleInputChange('knowledgeBase', value)}
                        placeholder="Select Knowledge Base"
                        loading={loading.knowledgeBase}
                    />
                </div>

                <div className="section-group">
                    <label className="section-title">Instruction</label>
                    <p className="section-description">
                        Set the primary instructions to guide the agent's behavior and responses. Include function calls to enhance the agent's capabilities and task execution.
                    </p>
                    <textarea
                        value={data.instruction}
                        onChange={(e) => handleInputChange('instruction', e.target.value)}
                        className="instruction-textarea"
                        placeholder="Enter instructions for the agent..."
                    />
                    <div className="prompt-buttons">
                        <button className="prompt-button">Prompt-1</button>
                        <button className="prompt-button">Prompt-2</button>
                    </div>
                    <button className="regenerate-button">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Regenerate
                    </button>
                </div>
            </div>

            <div className="save-status">
                {isLoading && (
                    <div className="status-message loading">
                        <span className="spinner"></span>
                        Saving...
                    </div>
                )}
                {tempSaveStatus === 'success' && (
                    <div className="status-message success">
                        ✓ Data saved automatically
                    </div>
                )}
                {tempSaveStatus === 'error' && (
                    <div className="status-message error">
                        ⚠ Failed to save data
                    </div>
                )}
            </div>


        </div>
    );
};

export default TrainingDataStep;
