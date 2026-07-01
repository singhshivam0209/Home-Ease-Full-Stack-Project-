import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css'; // Global tailwind or component layout boundaries baseline sheets
import App from './App.tsx'; // Main centralized hub junction box orchestrator

// Mounting the virtual application structure to native browser index.html placeholder node container
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);