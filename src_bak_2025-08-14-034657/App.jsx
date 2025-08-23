import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import Verified from './pages/Verified';

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-neutral-900 text-neutral-100">
      <header className="border-b border-neutral-800">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="font-semibold tracking-wide">The Bit Bumper</Link>
          <nav className="flex items-center gap-4 text-sm">
            <Link to="/verified" className="hover:underline">Verified</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-4 py-8">{children}</main>
    </div>
  );
}

function Home() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">Welcome</h1>
      <p>Use the navigation to register, verify, and log in.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/verified" element={<Verified />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
