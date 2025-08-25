import React, { useState } from 'react';
import './CustomDropdown.css';

const CustomDropdown = ({
    options,
    value,
    onChange,
    placeholder,
    keyField = 'name',
    loading = false
}) => {
    const [isOpen, setIsOpen] = useState(false);

    if (loading) {
        return (
            <div className="dropdown-container">
                <div className="dropdown-button dropdown-loading">
                    <span>Loading...</span>
                    <div className="spinner"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="dropdown-container">
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="dropdown-button"
            >
                <span className={value ? 'dropdown-text' : 'dropdown-placeholder'}>
                    {value || placeholder}
                </span>
                <svg
                    className={`dropdown-icon ${isOpen ? 'dropdown-icon-open' : ''}`}
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polyline points="6,9 12,15 18,9"></polyline>
                </svg>
            </button>

            {isOpen && (
                <>
                    <div className="dropdown-overlay" onClick={() => setIsOpen(false)} />
                    <div className="dropdown-menu">
                        {options.length === 0 ? (
                            <div className="dropdown-item dropdown-empty">No options available</div>
                        ) : (
                            options.map((option, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => {
                                        onChange(option[keyField]);
                                        setIsOpen(false);
                                    }}
                                    className="dropdown-item dropdown-option"
                                >
                                    {option[keyField]}
                                </button>
                            ))
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default CustomDropdown;
