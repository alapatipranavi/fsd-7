import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function Home() {
  const [count, setCount] = useState(0);
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>🏠 Home Page</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

function About() {
  return (
    <div style={{ textAlign: 'center' }}>
      <h2>ℹ️ About Page</h2>
      <p>This is a simple React Router example!</p>
    </div>
  );
}

function App() {
  return (
    <Router>
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <h2>React Router & Updating Screen Example</h2>

        {/* Navigation Links */}
        <nav>
          <Link to="/">Home</Link> | <Link to="/about">About</Link>
        </nav>
        <hr />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
