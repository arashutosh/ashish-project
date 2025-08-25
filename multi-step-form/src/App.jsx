import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadTemporaryData } from './store/formSlice';
import Breadcrumbs from './components/Breadcrumbs';
import BasicInfoStep from './components/steps/PersonalInfoStep';
import AddSourceDataStep from './components/steps/AddressStep';
import TrainingDataStep from './components/steps/PreferencesStep';
import ChatSettingsStep from './components/steps/ReviewStep';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { currentStep } = useSelector((state) => state.form);

  // Load temporary data on app start
  useEffect(() => {
    dispatch(loadTemporaryData());
  }, [dispatch]);

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <BasicInfoStep />;
      case 2:
        return <AddSourceDataStep />;
      case 3:
        return <TrainingDataStep />;
      case 4:
        return <ChatSettingsStep />;
      default:
        return <BasicInfoStep />;
    }
  };

  return (
    <div className="app">
      <div className="app-container">
        <header className="app-header">
          <div className="breadcrumb">
            <span>Home</span>
            <span className="breadcrumb-separator">/</span>
            <span>Create Agent</span>
          </div>
          <h1>Create Agent</h1>
          <p>Configure your AI agent with multi-step setup and automatic data saving</p>
        </header>

        <main className="app-main">
          <Breadcrumbs />
          {renderCurrentStep()}
          <Navigation />
        </main>

        <footer className="app-footer">
          <p>&copy; 2024 Agent Creation Form. Built with React, Redux, and Vite.</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
