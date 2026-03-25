import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import CreatePost from './components/CreatePost';
import Dashboard from './components/Dashboard';

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-[#050505] text-white selection:bg-indigo-500 selection:text-white pb-20 px-4 pt-10">
        <Toaster 
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#18181b',
              color: '#d1d1d6',
              border: '1px solid #27272a',
              borderRadius: '16px',
              fontWeight: 'bold',
              padding: '16px 24px',
            },
            success: {
               iconTheme: {
                  primary: '#6366f1',
                  secondary: 'white',
               },
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreatePost />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
