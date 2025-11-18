import React from 'react';
import { AvatarAssistant } from './components/AvatarAssistant';
import './App.css';

function App() {
  return (
    <div style={{ padding: 40, fontFamily: 'system-ui, sans-serif' }}>
      <h1>AI Avatar Assistant — MVP</h1>
      <AvatarAssistant />
    </div>
  );
}

export default App;
