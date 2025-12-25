import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/main.scss';

const container = document.getElementById('root') || document.body.appendChild(document.createElement('div'));
container.id = 'root';

createRoot(container).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
