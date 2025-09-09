import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // State to store the user's name, defaulting to 'Guest'
  const [userName, setUserName] = useState('Guest');

  // useEffect to update the document title whenever the userName changes
  // This personalizes the browser tab to greet the user by name
  useEffect(() => {
    document.title = `Welcome, ${userName}`;
  }, [userName]);

  return (
    <div style={{ margin: '2rem' }}>
      <h1>Hello, {userName}!</h1>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  );
}

export default App;
