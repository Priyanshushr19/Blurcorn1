import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { CompanySettingsProvider } from './context/CompanySettingsContext.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { EnquiryModalProvider } from './context/EnquiryModalContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ToastProvider>
        <CompanySettingsProvider>
          <AuthProvider>
            <EnquiryModalProvider>
              <App />
            </EnquiryModalProvider>
          </AuthProvider>
        </CompanySettingsProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>
);
