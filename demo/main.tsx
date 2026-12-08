import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles/richuff-ui.css';
import './demo.css';
import App from './App.js';

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
