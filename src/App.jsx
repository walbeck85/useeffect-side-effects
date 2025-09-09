import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // State to store the user's name, defaulting to 'Guest'
  const [userName, setUserName] = useState('Guest');
  const [userData, setUserData] = useState(null);

  // useEffect to update the document title whenever the userName changes
  // This personalizes the browser tab to greet the user by name
  useEffect(() => {
    document.title = `Welcome, ${userName}`;
  }, [userName]);

  // useEffect to fetch user data once when the component mounts
  // This demonstrates how to perform side effects like API calls in React
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((response) => response.json())
      .then((data) => setUserData(data))
      .catch((error) => console.error("Error fetching user data:", error));
  }, []);
  
  // useEffect to handle window click events
  // This side effect logs a message whenever the user clicks anywhere in the window
  // The cleanup function removes the listener to prevent memory leaks when the component unmounts
  useEffect(() => {
    const handleWindowClick = () => {
      console.log("Window was clicked!");
    };

    // Attach event listener
    window.addEventListener("click", handleWindowClick);

    // Cleanup function: remove the event listener on unmount
    return () => {
      window.removeEventListener("click", handleWindowClick);
    };
  }, []);
  return (
    <div style={{ margin: '2rem' }}>
      <h1>Hello, {userName}!</h1>
      <input
        type="text"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
        placeholder="Enter your name"
      />
      {userData && (
        <div style={{ marginTop: '1rem' }}>
          <h2>User Info</h2>
          <p>Name: {userData.name}</p>
          <p>Email: {userData.email}</p>
        </div>
      )}
    </div>
  );
}

export default App;
