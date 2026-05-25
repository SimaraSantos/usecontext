// src/main.tsx (ou App.tsx, dependendo da estrutura do projeto Vite)
   import React from 'react';
   import ReactDOM from 'react-dom/client';
   import App from './App';
   import { ThemeProvider } from './contexts/ThemeContext/ThemeProvider';
   import './index.css'; // Arquivo CSS global para estilos de tema

   ReactDOM.createRoot(document.getElementById('root')!).render(
     <React.StrictMode>
       <ThemeProvider>
         <App />
       </ThemeProvider>
     </React.StrictMode>
   );