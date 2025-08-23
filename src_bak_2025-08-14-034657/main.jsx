import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import baseUrl from './config';

const App = () => {
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [message, setMessage] = useState('');

  const register = async () => {
    try {
      const res = await fetch(`${baseUrl}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: registerEmail, password: registerPassword }),
      });
      const data = await res.json();
      console.log('Register response:', data);
      setMessage(data.message || JSON.stringify(data));
    } catch (err) {
      console.error('Register error:', err);
      setMessage('Registration failed.');
    }
  };

  const login = async () => {
    try {
      const res = await fetch(`${baseUrl}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = await res.json();
      console.log('Login response:', data);
      setMessage(data.message || JSON.stringify(data));
    } catch (err) {
      console.error('Login error:', err);
      setMessage('Login failed.');
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '2rem' }}>
      <h1>The Bit Bumper</h1>

      <h2>Register</h2>
      <input
        type="email"
        placeholder="Email"
        value={registerEmail}
        onChange={(e) => setRegisterEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={registerPassword}
        onChange={(e) => setRegisterPassword(e.target.value)}
      />
      <button onClick={register}>Register</button>

      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={loginEmail}
        onChange={(e) => setLoginEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={loginPassword}
        onChange={(e) => setLoginPassword(e.target.value)}
      />
      <button onClick={login}>Login</button>

      <p style={{ marginTop: '1rem', color: 'green' }}>{message}</p>
    </div>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
