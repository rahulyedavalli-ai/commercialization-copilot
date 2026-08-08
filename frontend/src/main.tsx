import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import { BrowserRouter } from 'react-router-dom';

import App from './app/App';
import { WorkflowProvider } from './workflow/WorkflowContext';
import { theme } from './theme/theme';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <WorkflowProvider>
          <App />
        </WorkflowProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
