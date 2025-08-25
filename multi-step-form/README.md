# Multi-Step Form with Redux and React

A beautiful, modern multi-step form built with React, Vite, and Redux Toolkit. Features automatic data saving, breadcrumb navigation, and JSON file storage.

## Features

- 🚀 **Modern Tech Stack**: Built with React 18, Vite, and Redux Toolkit
- 📝 **Multi-Step Form**: 4-step form with breadcrumb navigation
- 💾 **Auto-Save**: Automatic temporary data saving on each step
- 📁 **JSON Storage**: Temporary and permanent JSON file storage
- 🎨 **Beautiful UI**: Modern, responsive design with smooth animations
- ✅ **Form Validation**: Comprehensive validation with error handling
- 📱 **Responsive**: Works perfectly on all device sizes
- ♿ **Accessible**: Built with accessibility best practices

## Form Steps

1. **Personal Information**: Basic user details (name, email, phone)
2. **Address**: Contact address information
3. **Preferences**: User preferences and settings
4. **Review & Submit**: Review all data before final submission

## Installation

1. Clone the repository or navigate to the project directory:
   ```bash
   cd multi-step-form
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development servers (both client and server):
   ```bash
   npm start
   ```

   This will start:
   - React client on `http://localhost:5173`
   - Express server on `http://localhost:3001`

Alternatively, you can run them separately:

```bash
# Start only the client
npm run dev

# Start only the server (in another terminal)
npm run server
```

## How It Works

### Data Storage

- **Temporary Storage**: Each step automatically saves data to `data/temp-form-data.json`
- **Permanent Storage**: Final submission saves to `data/final-form-data.json`
- **Auto-Save**: Data is saved automatically 2 seconds after user stops typing
- **Manual Save**: Users can manually save progress using the "Save Progress" button

### State Management

- **Redux Toolkit**: Manages form state, current step, and API status
- **Async Thunks**: Handle API calls for saving/loading data
- **Persistent State**: Form state persists across page refreshes

### API Endpoints

- `POST /api/save-temp` - Save temporary form data
- `GET /api/load-temp` - Load temporary form data
- `POST /api/save-final` - Save final form submission
- `GET /api/submissions` - View all submissions
- `DELETE /api/clear-temp` - Clear temporary data

## Project Structure

```
src/
├── components/
│   ├── steps/
│   │   ├── PersonalInfoStep.jsx
│   │   ├── AddressStep.jsx
│   │   ├── PreferencesStep.jsx
│   │   ├── ReviewStep.jsx
│   │   └── StepStyles.css
│   ├── Breadcrumbs.jsx
│   ├── Breadcrumbs.css
│   ├── Navigation.jsx
│   └── Navigation.css
├── store/
│   ├── store.js
│   └── formSlice.js
├── utils/
│   └── validation.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Technologies Used

- **Frontend**: React 18, Redux Toolkit, Vite
- **Backend**: Express.js, fs-extra
- **Styling**: CSS3 with modern features
- **State Management**: Redux Toolkit with async thunks
- **Build Tool**: Vite
- **Development**: Concurrently for running multiple processes

## Features in Detail

### Breadcrumb Navigation
- Visual progress indicator
- Shows current step and completion status
- Responsive design for mobile devices

### Form Validation
- Real-time validation with error messages
- Email format validation
- Phone number validation (optional)
- Required field validation
- ZIP/Postal code validation

### Auto-Save Functionality
- Debounced auto-save (2-second delay)
- Visual feedback for save status
- Manual save option available
- Error handling for failed saves

### Responsive Design
- Mobile-first approach
- Smooth animations and transitions
- Touch-friendly interface
- Accessible design patterns

## Development Scripts

- `npm run dev` - Start development client
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run server` - Start Express server
- `npm start` - Start both client and server
- `npm run lint` - Run ESLint

## Data Files

The application creates a `data/` directory with:
- `temp-form-data.json` - Temporary form data (cleared on final submission)
- `final-form-data.json` - Array of all completed form submissions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.