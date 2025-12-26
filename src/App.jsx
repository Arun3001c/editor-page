import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Editor from './components/Editor';
import { ThemeProvider } from './components/Editor';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Editor />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;