"use client";
import { useState } from "react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function handleSignup(e: any) {
    e.preventDefault();

    const url = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/signup`;
    const apiKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        apikey: apiKey!,
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();
    if (res.ok) {
      setMessage("✅ Check your email to confirm your account!");
    } else {
      setMessage(`❌ ${data.error?.message || "Signup failed"}`);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <form onSubmit={handleSignup} className="bg-gray-900 p-6 rounded-xl w-96">
        <h1 className="text-2xl mb-4 font-semibold text-center">Sign Up</h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 rounded bg-gray-800"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 w-full p-2 rounded font-semibold"
        >
          Create Account
        </button>
        <p className="mt-4 text-sm text-center text-gray-400">
          Already have an account?{" "}
          <a href="/login" className="text-blue-400 hover:underline">
            Login
          </a>
        </p>
        {message && <p className="mt-3 text-center text-sm">{message}</p>}
      </form>
    </main>
  );
}
