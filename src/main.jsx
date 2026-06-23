import React from 'react';
import ReactDOM from 'react-dom/client';
// qolgan kodlar...
import App from './App.jsx';
import './styles/global.scss' // <-- Mana shu qatorni qo'shing (Tailwind o'rniga)
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);