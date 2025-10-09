"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    companyName: '',
    preferredLanguage: 'en',
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setSuccess(true);
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Registration failed');
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md space-y-4 border rounded p-6 bg-white text-center">
          <h1 className="text-xl font-semibold">Thank you for registering!</h1>
          <p className="text-sm text-gray-700">
            You’ll receive an email once your account has been reviewed and approved.
          </p>
          <button onClick={() => router.push('/')} className="w-full bg-black text-white py-2 rounded">
            Return to Homepage
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 border rounded p-6 bg-white">
        <h1 className="text-xl font-semibold">Create your account</h1>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        <div className="space-y-1">
          <label className="text-sm">Name</label>
          <input className="w-full border rounded p-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Email</label>
          <input className="w-full border rounded p-2" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Password</label>
          <input type="password" className="w-full border rounded p-2" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Company Name</label>
          <input className="w-full border rounded p-2" value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} />
        </div>
        <div className="space-y-1">
          <label className="text-sm">Language after signup</label>
          <select className="w-full border rounded p-2" value={form.preferredLanguage} onChange={(e) => setForm({ ...form, preferredLanguage: e.target.value })}>
            <option value="en">English</option>
            <option value="es">Español</option>
            <option value="fil">Filipino</option>
          </select>
        </div>
        <button className="w-full bg-black text-white py-2 rounded">Sign up</button>
      </form>
    </div>
  );
}
