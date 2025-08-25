import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormData, saveTemporaryData, setTools } from '../../store/formSlice';
import CustomDropdown from '../CustomDropdown';
import './StepStyles.css';

const AddSourceDataStep = () => {
    const dispatch = useDispatch();
    const { data, serverData, loading, isLoading, tempSaveStatus } = useSelector((state) => state.form);
    const [searchTerm, setSearchTerm] = useState('');

    const models = [
        { name: 'Open AI' },
        { name: 'Claude' },
        { name: 'Gemini' },
        { name: 'Llama' }
    ];

    const handleInputChange = (field, value) => {
        dispatch(updateFormData({ [field]: value }));
    };

    const toggleTool = (tool) => {
        const isSelected = data.selectedTools.some(t => t.name === tool.name);
        const newSelectedTools = isSelected
            ? data.selectedTools.filter(t => t.name !== tool.name)
            : [...data.selectedTools, tool];

        dispatch(updateFormData({ selectedTools: newSelectedTools }));
    };

    // Load tools data
    useEffect(() => {
        const fetchTools = async () => {
            try {
                const response = await fetch('/server/tools.json');
                if (response.ok) {
                    const toolsData = await response.json();
                    dispatch(setTools(toolsData));
                } else {
                    throw new Error('Failed to fetch tools');
                }
            } catch (error) {
                console.error('Error fetching tools:', error);
                // Fallback data
                dispatch(setTools([
                    { name: 'Web Search' },
                    { name: 'Email Integration' },
                    { name: 'Calendar Access' },
                    { name: 'File Upload' }
                ]));
            }
        };

        fetchTools();
    }, [dispatch]);

    // Auto-save on input change with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (data.model || data.selectedTools.length > 0) {
                const currentFormData = {
                    currentStep: 2,
                    data
                };
                dispatch(saveTemporaryData(currentFormData));
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [data.model, data.selectedTools, data, dispatch]);

    const filteredTools = serverData.tools.filter(tool =>
        tool.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="form-step">
            <div className="step-header">
                <h2>Add Source Data</h2>
                <p>Select tools and model for your AI agent.</p>
            </div>

            <div className="source-data-container">
                <div className="section-group">
                    <h3 className="section-title">Tools</h3>
                    <p className="section-description">
                        Select the tools the agent will use to perform tasks and enhance its capabilities.
                    </p>

                    <div className="tools-grid">
                        <div className="tools-section">
                            <input
                                type="text"
                                placeholder="Search tools..."
                                className="tools-search"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />

                            <div className="tools-list">
                                {loading.tools ? (
                                    <div className="empty-tools">Loading tools...</div>
                                ) : filteredTools.length === 0 ? (
                                    <div className="empty-tools">No tools found</div>
                                ) : (
                                    filteredTools.map((tool, index) => (
                                        <div key={index} className="tool-item">
                                            <div className="tool-info">
                                                <div className="tool-icon">
                                                    <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                </div>
                                                <span className="tool-name">{tool.name}</span>
                                            </div>
                                            <button
                                                onClick={() => toggleTool(tool)}
                                                className={`tool-button ${data.selectedTools.some(t => t.name === tool.name) ? 'added' : ''}`}
                                            >
                                                {data.selectedTools.some(t => t.name === tool.name) ? 'Added' : 'Add'}
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        <div className="tools-section selected-tools">
                            <h4 className="section-title">Added Tools</h4>
                            <div className="tools-list">
                                {data.selectedTools.length === 0 ? (
                                    <div className="empty-tools">No tools added yet</div>
                                ) : (
                                    data.selectedTools.map((tool, index) => (
                                        <div key={index} className="tool-item selected-tool-item">
                                            <div className="tool-info">
                                                <div className="tool-icon selected-tool-icon">
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                </div>
                                                <span className="tool-name">{tool.name}</span>
                                            </div>
                                            <button
                                                onClick={() => toggleTool(tool)}
                                                className="remove-button"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="section-group">
                    <label className="section-title">Model</label>
                    <p className="section-description">
                        Choose from the available Large Language Models (LLMs) to power your AI agents' understanding and decision-making abilities.
                    </p>
                    <CustomDropdown
                        options={models}
                        value={data.model}
                        onChange={(value) => handleInputChange('model', value)}
                        placeholder="Select Model"
                    />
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

export default AddSourceDataStep;
