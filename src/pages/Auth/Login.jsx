// src/pages/Auth/Login.jsx

import React, { useState } from "react";

// Ganti logo/svg di bawah dengan logo SaldoGo jika punya asset SVG/PNG sendiri!
const SaldoGoLogo = () => (
  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-pink-300 flex items-center justify-center shadow-lg mb-2">
    {/* Icon Plus Bold, mirip SaldoGo (ganti dengan logo sesungguhnya jika ada) */}
    <svg width={40} height={40} fill="none" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="#fff" />
      <path
        d="M8 12h8M12 8v8M12 8v8"
        stroke="#ec4899"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

export default function Login({ onLogin }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      if (onLogin) {
        onLogin({ name });
      } else {
        alert("Login Berhasil! (dummy handler)");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-8">
      <div className="relative w-full max-w-md mx-auto">
        {/* Gradasi ciri khas SaldoGo */}
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 z-10">
          <SaldoGoLogo />
        </div>
        <div className="pt-16 pb-8 px-7 bg-white shadow-xl rounded-2xl relative flex flex-col items-center">
          {/* Nama app & subtitle */}
          <h1 className="text-2xl font-extrabold text-pink-600 mb-1 font-sans tracking-tighter drop-shadow">
            SaldoGo
          </h1>
          <p className="text-gray-500 font-medium mb-5 text-center">
            Masuk ke dashboard keuanganmu
          </p>

          {/* Form login */}
          <form onSubmit={handleSubmit} className="w-full">
            <div className="mb-5">
              <label
                htmlFor="name"
                className="block text-sm font-semibold text-pink-600 mb-2"
              >
                Nama Pengguna
              </label>
              <input
                type="text"
                id="name"
                className="w-full border border-pink-200 rounded-lg px-4 py-2 text-gray-700 bg-pink-50 focus:ring-2 focus:ring-pink-300 focus:border-pink-400 transition"
                placeholder="Nama lengkap kamu"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-r from-pink-500 to-pink-400 text-white font-bold text-lg shadow-lg shadow-pink-100 hover:from-pink-600 hover:to-pink-500 transition-all duration-150"
            >
              Masuk
            </button>
          </form>

          {/* Register link */}
          <div className="mt-6 text-center text-gray-500 text-sm">
            Belum punya akun?{" "}
            <a
              href="/register"
              className="font-semibold text-pink-600 hover:underline hover:text-pink-500 transition"
            >
              Register
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}