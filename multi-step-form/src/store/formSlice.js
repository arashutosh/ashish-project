import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// Async thunk for saving temporary data
export const saveTemporaryData = createAsyncThunk(
  'form/saveTemporaryData',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/save-temp', formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to save temporary data');
    }
  }
);

// Async thunk for saving final data
export const saveFinalData = createAsyncThunk(
  'form/saveFinalData',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post('/api/save-final', formData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to save final data');
    }
  }
);

// Async thunk for loading temporary data
export const loadTemporaryData = createAsyncThunk(
  'form/loadTemporaryData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('/api/load-temp');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Failed to load temporary data');
    }
  }
);

const initialState = {
  currentStep: 1,
  totalSteps: 4,
  data: {
    agentName: 'Customer Query Handler',
    category: '',
    description: '',
    knowledgeBase: '',
    instruction: '',
    model: 'Open AI',
    selectedTools: [],
    welcomeMessage: '',
    citations: false,
    toolCitations: false,
    uploadFile: false,
    followUpSuggestions: false,
    voiceConfiguration: false
  },
  serverData: {
    categories: [],
    knowledgeBase: [],
    tools: []
  },
  loading: {
    categories: true,
    knowledgeBase: true,
    tools: true
  },
  isLoading: false,
  error: null,
  tempSaveStatus: null,
  finalSaveStatus: null,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setCurrentStep: (state, action) => {
      state.currentStep = action.payload;
    },
    updateFormData: (state, action) => {
      state.data = { ...state.data, ...action.payload };
    },
    setCategories: (state, action) => {
      state.serverData.categories = action.payload;
      state.loading.categories = false;
    },
    setKnowledgeBase: (state, action) => {
      state.serverData.knowledgeBase = action.payload;
      state.loading.knowledgeBase = false;
    },
    setTools: (state, action) => {
      state.serverData.tools = action.payload;
      state.loading.tools = false;
    },
    setLoading: (state, action) => {
      state.loading = { ...state.loading, ...action.payload };
    },
    nextStep: (state) => {
      if (state.currentStep < state.totalSteps) {
        state.currentStep += 1;
      }
    },
    prevStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep -= 1;
      }
    },
    resetForm: (state) => {
      state.currentStep = 1;
      state.data = initialState.data;
      state.error = null;
      state.tempSaveStatus = null;
      state.finalSaveStatus = null;
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSaveStatus: (state) => {
      state.tempSaveStatus = null;
      state.finalSaveStatus = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Save temporary data
      .addCase(saveTemporaryData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveTemporaryData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.tempSaveStatus = 'success';
      })
      .addCase(saveTemporaryData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.tempSaveStatus = 'error';
      })
      // Save final data
      .addCase(saveFinalData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(saveFinalData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.finalSaveStatus = 'success';
      })
      .addCase(saveFinalData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
        state.finalSaveStatus = 'error';
      })
      // Load temporary data
      .addCase(loadTemporaryData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loadTemporaryData.fulfilled, (state, action) => {
        state.isLoading = false;
        if (action.payload) {
          state.data = { ...state.data, ...action.payload.data };
          state.currentStep = action.payload.currentStep || 1;
        }
      })
      .addCase(loadTemporaryData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setCurrentStep,
  updateFormData,
  setCategories,
  setKnowledgeBase,
  setTools,
  setLoading,
  nextStep,
  prevStep,
  resetForm,
  clearError,
  clearSaveStatus,
} = formSlice.actions;

export default formSlice.reducer;
