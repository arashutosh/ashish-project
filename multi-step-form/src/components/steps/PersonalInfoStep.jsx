import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormData, saveTemporaryData, setCategories } from '../../store/formSlice';
import CustomDropdown from '../CustomDropdown';
import './StepStyles.css';

const BasicInfoStep = () => {
    const dispatch = useDispatch();
    const { data, serverData, loading, isLoading, tempSaveStatus } = useSelector((state) => state.form);

    const handleInputChange = (field, value) => {
        dispatch(updateFormData({ [field]: value }));
    };

    // Load categories data
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('/server/categories.json');
                if (response.ok) {
                    const categoriesData = await response.json();
                    dispatch(setCategories(categoriesData));
                } else {
                    throw new Error('Failed to fetch categories');
                }
            } catch (error) {
                console.error('Error fetching categories:', error);
                // Fallback data
                dispatch(setCategories([
                    { name: 'Sales' },
                    { name: 'Customer Service' },
                    { name: 'Technical Support' },
                    { name: 'Marketing' }
                ]));
            }
        };

        fetchCategories();
    }, [dispatch]);

    // Auto-save on input change with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (data.agentName || data.category || data.description) {
                const currentFormData = {
                    currentStep: 1,
                    data
                };
                dispatch(saveTemporaryData(currentFormData));
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [data.agentName, data.category, data.description, data, dispatch]);

    return (
        <div className="form-step">
            <div className="step-header">
                <h2>Basic Info</h2>
                <p>Set up the basic information for your AI agent.</p>
            </div>

            <div className="form-grid">
                <div className="form-group">
                    <label htmlFor="agentName" className="form-label">
                        Agent Name *
                    </label>
                    <input
                        type="text"
                        id="agentName"
                        className="form-input"
                        value={data.agentName}
                        onChange={(e) => handleInputChange('agentName', e.target.value)}
                        placeholder="Enter agent name"
                        required
                    />
                </div>

                <div className="form-group">
                    <label className="form-label">
                        Categories *
                    </label>
                    <CustomDropdown
                        options={serverData.categories}
                        value={data.category}
                        onChange={(value) => handleInputChange('category', value)}
                        placeholder="Select category"
                        loading={loading.categories}
                    />
                </div>
            </div>

            <div className="form-group">
                <label htmlFor="description" className="form-label">
                    Agent Description (Optional)
                </label>
                <textarea
                    id="description"
                    value={data.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="form-textarea"
                    placeholder="Enter agent description"
                />
                <button className="template-button">Add as a template</button>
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

export default BasicInfoStep;
