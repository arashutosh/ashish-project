import express from 'express';
import cors from 'cors';
import fs from 'fs-extra';
import path from 'path';

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from server directory
app.use('/server', express.static(path.join(process.cwd(), 'server')));

// Ensure data directories exist
const dataDir = path.join(process.cwd(), 'data');
const tempFile = path.join(dataDir, 'temp-form-data.json');
const finalFile = path.join(dataDir, 'final-form-data.json');

fs.ensureDirSync(dataDir);

// Routes

// Save temporary form data
app.post('/api/save-temp', async (req, res) => {
  try {
    const formData = {
      ...req.body,
      timestamp: new Date().toISOString(),
      lastSaved: new Date().toISOString()
    };
    
    await fs.writeJson(tempFile, formData, { spaces: 2 });
    
    res.json({ 
      success: true, 
      message: 'Temporary data saved successfully',
      timestamp: formData.timestamp
    });
  } catch (error) {
    console.error('Error saving temporary data:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to save temporary data',
      error: error.message 
    });
  }
});

// Load temporary form data
app.get('/api/load-temp', async (req, res) => {
  try {
    const exists = await fs.pathExists(tempFile);
    
    if (!exists) {
      return res.json({ 
        success: true, 
        data: null, 
        message: 'No temporary data found' 
      });
    }
    
    const data = await fs.readJson(tempFile);
    
    res.json({ 
      success: true, 
      data: data,
      message: 'Temporary data loaded successfully' 
    });
  } catch (error) {
    console.error('Error loading temporary data:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to load temporary data',
      error: error.message 
    });
  }
});

// Save final form data
app.post('/api/save-final', async (req, res) => {
  try {
    const formData = {
      ...req.body,
      submittedAt: new Date().toISOString(),
      id: `form_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    // Check if final file exists and has data
    let finalData = [];
    const exists = await fs.pathExists(finalFile);
    
    if (exists) {
      try {
        const existingData = await fs.readJson(finalFile);
        finalData = Array.isArray(existingData) ? existingData : [existingData];
      } catch (error) {
        console.warn('Error reading existing final data, starting fresh:', error);
      }
    }
    
    // Add new form data
    finalData.push(formData);
    
    // Save to final file
    await fs.writeJson(finalFile, finalData, { spaces: 2 });
    
    // Remove temporary file after successful final save
    if (await fs.pathExists(tempFile)) {
      await fs.remove(tempFile);
    }
    
    res.json({ 
      success: true, 
      message: 'Form submitted successfully',
      id: formData.id,
      submittedAt: formData.submittedAt
    });
  } catch (error) {
    console.error('Error saving final data:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to submit form',
      error: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Data directory: ${dataDir}`);
  console.log(`Temporary file: ${tempFile}`);
  console.log(`Final file: ${finalFile}`);
});
